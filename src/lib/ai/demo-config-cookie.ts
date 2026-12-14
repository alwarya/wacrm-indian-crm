import { cookies } from 'next/headers'
import { decrypt, encrypt } from '@/lib/whatsapp/encryption'
import { DEMO_ACCOUNT_ID } from '@/lib/demo/mode'
import { getDemoDb, persistDemoDb } from '@/lib/demo/db'

/**
 * Demo Mode keeps its database in a per-instance temp file, so on a
 * serverless host the AI config (and the key the user pasted) would vanish
 * on refresh / cold start. We mirror the `ai_configs` row into an
 * encrypted, HttpOnly cookie (the key inside is already AES-GCM
 * ciphertext, and the whole payload is encrypted again) and re-hydrate the
 * demo DB from it on every request.
 */
export const DEMO_AI_COOKIE = 'folloup_demo_ai'
const MAX_AGE = 60 * 60 * 24 * 7
const MAX_PROMPT = 1200

type Row = Record<string, unknown>

export async function writeDemoAiCookie(row: Row): Promise<void> {
  try {
    const slim = {
      ...row,
      system_prompt:
        typeof row.system_prompt === 'string'
          ? row.system_prompt.slice(0, MAX_PROMPT)
          : row.system_prompt ?? null,
      embeddings_api_key: null,
    }
    const store = await cookies()
    store.set(DEMO_AI_COOKIE, encrypt(JSON.stringify(slim)), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: MAX_AGE,
    })
  } catch (err) {
    console.error('[demo ai cookie] write skipped:', err)
  }
}

export async function clearDemoAiCookie(): Promise<void> {
  try {
    const store = await cookies()
    store.delete(DEMO_AI_COOKIE)
  } catch {
    // ignore
  }
}

/** Put the cookie's config back into the in-memory demo DB if missing. */
export async function hydrateDemoAiConfig(): Promise<void> {
  try {
    const store = await cookies()
    const raw = store.get(DEMO_AI_COOKIE)?.value
    if (!raw) return
    const db = getDemoDb() as unknown as Record<string, Row[] | undefined>
    const rows = (db.ai_configs ??= [])
    const saved = JSON.parse(decrypt(raw)) as Row
    const idx = rows.findIndex((r) => r.account_id === DEMO_ACCOUNT_ID)
    if (idx >= 0 && rows[idx].api_key === saved.api_key) return
    const next = { ...saved, account_id: DEMO_ACCOUNT_ID }
    if (idx >= 0) rows[idx] = { ...rows[idx], ...next }
    else rows.push(next)
    persistDemoDb()
  } catch {
    // Bad/rotated cookie: behave as "not configured".
  }
}

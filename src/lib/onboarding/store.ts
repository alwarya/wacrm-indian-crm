// Load and save onboarding progress (account_onboarding, migration 085)
// with the signed-in user's own client, so RLS keeps each account to
// its own row. Also works on the in-memory demo database.

import type { SupabaseClient } from '@supabase/supabase-js'
import {
  emptyProgress,
  isOnboardingStep,
  type OnboardingData,
  type OnboardingProgress,
  type OnboardingStep,
} from './steps'

export interface GoLiveChecklist {
  whatsappConnected: boolean
  aiRepliesOn: boolean
  hasProducts: boolean
  hasConversations: boolean
  /** Digits with country code for a wa.me test link, or null. */
  testNumber: string | null
}

function steps(v: unknown): OnboardingStep[] {
  return Array.isArray(v) ? v.filter(isOnboardingStep) : []
}

export async function loadProgress(db: SupabaseClient, accountId: string): Promise<OnboardingProgress> {
  const { data, error } = await db
    .from('account_onboarding')
    .select('data, done_steps, skipped_steps, completed_at')
    .eq('account_id', accountId)
    .maybeSingle()
  if (error) throw error
  if (!data) return emptyProgress()
  return {
    data: (data.data && typeof data.data === 'object' ? data.data : {}) as OnboardingData,
    doneSteps: steps(data.done_steps),
    skippedSteps: steps(data.skipped_steps),
    completedAt: (data.completed_at as string | null) ?? null,
  }
}

export async function saveProgress(db: SupabaseClient, accountId: string, p: OnboardingProgress): Promise<void> {
  const { error } = await db.from('account_onboarding').upsert(
    {
      account_id: accountId,
      data: p.data,
      done_steps: p.doneSteps,
      skipped_steps: p.skippedSteps,
      completed_at: p.completedAt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'account_id' },
  )
  if (error) throw error
}

async function count(db: SupabaseClient, table: string, accountId: string): Promise<number> {
  const { count: n, error } = await db
    .from(table)
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)
  if (error) return 0
  return n ?? 0
}

/** What is still open before the shop goes live. Best-effort: a failed read counts as not done. */
export async function loadChecklist(
  db: SupabaseClient,
  accountId: string,
  p: OnboardingProgress,
): Promise<GoLiveChecklist> {
  const [wa, ai, products, conversations] = await Promise.all([
    db.from('whatsapp_config').select('status').eq('account_id', accountId).maybeSingle(),
    db.from('ai_configs').select('is_active, auto_reply_enabled').eq('account_id', accountId).maybeSingle(),
    count(db, 'products', accountId),
    count(db, 'conversations', accountId),
  ])
  const number = p.data.whatsapp?.number ?? null
  return {
    whatsappConnected: (wa.data as { status?: string } | null)?.status === 'connected',
    aiRepliesOn: Boolean(
      (ai.data as { is_active?: boolean } | null)?.is_active &&
        (ai.data as { auto_reply_enabled?: boolean } | null)?.auto_reply_enabled,
    ),
    hasProducts: products > 0,
    hasConversations: conversations > 0,
    testNumber: number ? number.replace(/\D/g, '') : null,
  }
}

/**
 * Side effects of a saved step on the rest of the app, all best-effort:
 *  - shop: the account name becomes the shop name
 *  - catalogue: priced items become products, only when the account has none yet
 *    (an item with no price is kept in onboarding only, so Kakaji never quotes ₹0)
 */
export async function applyStepToAccount(
  db: SupabaseClient,
  accountId: string,
  step: OnboardingStep,
  data: OnboardingData,
): Promise<void> {
  try {
    if (step === 'shop' && data.shop?.shopName) {
      await db.from('accounts').update({ name: data.shop.shopName }).eq('id', accountId)
    }
    if (step === 'catalogue' && data.catalogue?.items.length) {
      const existing = await count(db, 'products', accountId)
      if (existing > 0) return
      const rows = data.catalogue.items
        .filter((i) => i.price != null)
        .map((i) => ({
          account_id: accountId,
          name: i.name,
          unit: 'pcs',
          unit_price: i.price,
          gst_rate: 0,
          price_includes_gst: true,
        }))
      if (rows.length) await db.from('products').insert(rows)
    }
  } catch (err) {
    console.warn(`[onboarding] applying ${step} failed:`, err instanceof Error ? err.message : err)
  }
}

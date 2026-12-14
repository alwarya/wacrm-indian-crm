import { beforeEach, describe, expect, it, vi } from 'vitest'

// Chainable query stub: every call is recorded; awaiting resolves to the
// rows for that query (hash lookup vs legacy scan).
const calls: string[] = []
let hashRows: Array<{ id: string }> = []
let legacyRows: Array<{ id: string; verify_token: string | null }> = []
const updates: Array<Record<string, unknown>> = []

function query() {
  let kind: 'hash' | 'legacy' | 'update' = 'legacy'
  const q: Record<string, unknown> = {
    select: () => q,
    eq: (col: string) => {
      if (col === 'verify_token_hash') kind = 'hash'
      return q
    },
    is: () => q,
    limit: () => q,
    update: (row: Record<string, unknown>) => {
      kind = 'update'
      updates.push(row)
      return q
    },
    then: (resolve: (v: unknown) => void) => {
      calls.push(kind)
      if (kind === 'hash') return resolve({ data: hashRows, error: null })
      if (kind === 'update') return resolve({ error: null })
      return resolve({ data: legacyRows, error: null })
    },
  }
  return q
}

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ from: () => query() }),
}))

import { GET } from './route'
import { encrypt } from '@/lib/whatsapp/encryption'
import { verifyTokenLookupHash } from '@/lib/whatsapp/verify-token'

function verifyRequest(ip: string, token = 'wrong') {
  return new Request(
    `https://app.example.com/api/whatsapp/webhook?hub.mode=subscribe&hub.challenge=c&hub.verify_token=${token}`,
    { headers: { 'x-real-ip': ip } },
  )
}

describe('GET /api/whatsapp/webhook verify', () => {
  beforeEach(() => {
    calls.length = 0
    updates.length = 0
    hashRows = []
    legacyRows = []
  })

  it('stops querying after 20 attempts a minute from one IP', async () => {
    for (let i = 0; i < 20; i++) {
      const res = await GET(verifyRequest('198.51.100.7'))
      expect(res.status).toBe(403)
    }
    const before = calls.length
    const limited = await GET(verifyRequest('198.51.100.7'))
    expect(limited.status).toBe(429)
    expect(calls.length).toBe(before)

    // Another IP is unaffected.
    const other = await GET(verifyRequest('198.51.100.8'))
    expect(other.status).toBe(403)
  })

  it('answers from the hash lookup without scanning stored tokens', async () => {
    hashRows = [{ id: 'cfg-1' }]
    const res = await GET(verifyRequest('203.0.113.1', 'good-token'))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('c')
    expect(calls).toEqual(['hash'])
  })

  it('falls back to legacy rows and stores the hash on a match', async () => {
    legacyRows = [{ id: 'cfg-1', verify_token: encrypt('good-token') }]
    const res = await GET(verifyRequest('203.0.113.2', 'good-token'))
    expect(res.status).toBe(200)
    expect(updates[0]).toMatchObject({ verify_token_hash: verifyTokenLookupHash('good-token') })
  })
})

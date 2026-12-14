import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const rpc = vi.fn()
vi.mock('@/lib/automations/admin-client', () => ({ supabaseAdmin: () => ({ rpc }) }))
vi.mock('@/lib/demo/mode', () => ({
  isSupabaseConfigured: () => true,
  isDemoEnvForced: () => false,
}))

import { __resetRateLimitForTests, checkRateLimit } from './rate-limit'

const OPTS = { limit: 2, windowMs: 60_000 }

describe('checkRateLimit (shared store)', () => {
  beforeEach(() => {
    // The limiter skips the shared store under Vitest; turn that off here.
    vi.stubEnv('VITEST', '')
    rpc.mockReset()
    __resetRateLimitForTests()
  })
  afterEach(() => vi.unstubAllEnvs())

  it('uses the database count and never sends the raw key', async () => {
    rpc.mockResolvedValue({
      data: [{ allowed: false, remaining: 0, reset_at: '2030-01-01T00:00:00Z' }],
      error: null,
    })
    const r = await checkRateLimit('ip:203.0.113.9', OPTS)
    expect(r).toEqual({ success: false, remaining: 0, reset: Date.parse('2030-01-01T00:00:00Z'), limit: 2 })
    const [fn, args] = rpc.mock.calls[0]
    expect(fn).toBe('rate_limit_hit')
    expect(args.p_key).toMatch(/^[0-9a-f]{64}$/)
    expect(JSON.stringify(args)).not.toContain('203.0.113.9')
    expect(args).toMatchObject({ p_limit: 2, p_window_ms: 60_000 })
  })

  it('falls back to per-instance limits when the database fails', async () => {
    rpc.mockResolvedValue({ data: null, error: { message: 'down' } })
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect((await checkRateLimit('k', OPTS)).success).toBe(true)
    expect((await checkRateLimit('k', OPTS)).success).toBe(true)
    expect((await checkRateLimit('k', OPTS)).success).toBe(false)
  })
})

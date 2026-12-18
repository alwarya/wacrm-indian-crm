import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

const savedRows: Record<string, unknown>[] = []

function builder() {
  const b: Record<string, unknown> = {}
  const chain = () => b
  for (const m of ['select', 'eq', 'neq']) b[m] = vi.fn(chain)
  b.maybeSingle = vi.fn(async () => ({ data: null, error: null }))
  b.insert = vi.fn((row: Record<string, unknown>) => {
    savedRows.push(row)
    return Promise.resolve({ error: null })
  })
  b.update = vi.fn(() => ({ eq: vi.fn(async () => ({ error: null })) }))
  return b
}

const supabase = { from: vi.fn(() => builder()) }

vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(() => ({ from: vi.fn(() => builder()) })),
}))
vi.mock('@/lib/auth/account', () => ({
  requireRole: vi.fn(async () => ({ supabase, accountId: 'acct-1', userId: 'user-1' })),
  toErrorResponse: vi.fn(),
  UnauthorizedError: class extends Error {},
  ForbiddenError: class extends Error {},
}))
vi.mock('@/lib/demo/mode', () => ({ isDemoClient: () => false }))
vi.mock('@/lib/whatsapp/encryption', () => ({ encrypt: (s: string) => `enc:${s}` }))

const meta = {
  listWabaPhoneNumbers: vi.fn(async () => [{ id: 'pn-1' }]),
  subscribeWabaToApp: vi.fn(async () => {}),
  registerPhoneNumber: vi.fn(async () => ({ success: true, alreadyRegistered: false })),
  getPhoneNumberPlatform: vi.fn(async () => ({ isOnBizApp: false, platformType: 'CLOUD_API' })),
  requestSmbAppDataSync: vi.fn<(args: { syncType: string }) => Promise<string | null>>(
    async () => 'req-1',
  ),
}
vi.mock('@/lib/whatsapp/meta-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/whatsapp/meta-api')>()
  return { ...actual, ...meta }
})
vi.mock('@/lib/whatsapp/embedded-signup', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/whatsapp/embedded-signup')>()
  return {
    ...actual,
    embeddedSignupEnv: () => ({ appId: 'app', appSecret: 'secret', configId: 'cfg' }),
    exchangeSignupCode: vi.fn(async () => 'token'),
    inspectSignupToken: vi.fn(async () => ({ wabaIds: ['waba-1'], expiresAt: null })),
  }
})

const { GET } = await import('./route')
const { stateCookieValue } = await import('@/lib/whatsapp/embedded-signup')

function callback(mode?: string) {
  const req = new NextRequest(
    'https://app.example/api/whatsapp/embedded-signup/callback?code=c&state=S',
  )
  req.cookies.set('folloup_es_state', stateCookieValue('S', 'acct-1'))
  if (mode) req.cookies.set('folloup_es_mode', mode)
  return GET(req)
}

function outcome(res: Response) {
  return new URL(res.headers.get('location')!).searchParams.get('es')
}

describe('embedded signup callback', () => {
  beforeEach(() => {
    savedRows.length = 0
    for (const fn of Object.values(meta)) fn.mockClear()
  })

  it('registers a new number as before', async () => {
    const res = await callback()
    expect(outcome(res)).toBe('connected')
    expect(meta.registerPhoneNumber).toHaveBeenCalledTimes(1)
    expect(meta.requestSmbAppDataSync).not.toHaveBeenCalled()
    expect(savedRows[0]).toMatchObject({ phone_number_id: 'pn-1', status: 'connected' })
  })

  it('skips /register and asks for contacts and history for a WhatsApp Business app number', async () => {
    meta.getPhoneNumberPlatform.mockResolvedValueOnce({ isOnBizApp: true, platformType: 'CLOUD_API' })
    const res = await callback('business_app')
    expect(outcome(res)).toBe('connected_business_app')
    expect(meta.registerPhoneNumber).not.toHaveBeenCalled()
    expect(meta.requestSmbAppDataSync.mock.calls.map((c) => c[0].syncType)).toEqual([
      'smb_app_state_sync',
      'history',
    ])
    expect(savedRows[0]).toMatchObject({ status: 'connected', last_registration_error: null })
    expect(savedRows[0].registered_at).toEqual(expect.any(String))
  })

  it('trusts Meta over the button: a new number picked in the app flow is registered', async () => {
    const res = await callback('business_app')
    expect(outcome(res)).toBe('connected')
    expect(meta.registerPhoneNumber).toHaveBeenCalledTimes(1)
  })

  it('goes by the chosen flow when Meta cannot say', async () => {
    meta.getPhoneNumberPlatform.mockRejectedValueOnce(new Error('down'))
    const res = await callback('business_app')
    expect(outcome(res)).toBe('connected_business_app')
    expect(meta.registerPhoneNumber).not.toHaveBeenCalled()
  })

  it('still connects when the history sync request fails', async () => {
    meta.getPhoneNumberPlatform.mockResolvedValueOnce({ isOnBizApp: true, platformType: 'CLOUD_API' })
    meta.requestSmbAppDataSync.mockRejectedValue(new Error('too late'))
    const res = await callback('business_app')
    expect(outcome(res)).toBe('connected_business_app')
    meta.requestSmbAppDataSync.mockResolvedValue('req-1')
  })
})

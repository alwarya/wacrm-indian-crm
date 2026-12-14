import { beforeEach, describe, expect, it, vi } from 'vitest'

const createSignedUrl = vi.fn()
const getCurrentAccount = vi.fn()

vi.mock('@/lib/auth/account', async () => {
  const actual = await vi.importActual<typeof import('@/lib/auth/account')>('@/lib/auth/account')
  return { ...actual, getCurrentAccount: () => getCurrentAccount() }
})

import { UnauthorizedError } from '@/lib/auth/account'
import { GET } from './route'

function ctx(accountId = 'acc-1') {
  return {
    userId: `user-${Math.random()}`,
    accountId,
    role: 'agent',
    supabase: { storage: { from: vi.fn(() => ({ createSignedUrl })) } },
  }
}

function call(segments: string[]) {
  return GET(new Request('http://localhost/api/media/chat-media/x'), {
    params: Promise.resolve({ path: segments }),
  })
}

describe('GET /api/media/chat-media/[...path]', () => {
  beforeEach(() => {
    createSignedUrl.mockReset()
    getCurrentAccount.mockReset()
    createSignedUrl.mockResolvedValue({
      data: { signedUrl: 'https://abc.supabase.co/storage/v1/object/sign/chat-media/account-acc-1/r/a.jpg?token=t' },
      error: null,
    })
  })

  it('redirects a member to a signed URL for their own file', async () => {
    getCurrentAccount.mockResolvedValue(ctx())
    const res = await call(['account-acc-1', 'r', 'a.jpg'])
    expect(res.status).toBe(302)
    expect(res.headers.get('location')).toContain('/object/sign/chat-media/account-acc-1/r/a.jpg?token=t')
    expect(res.headers.get('cache-control')).toMatch(/^private/)
    expect(createSignedUrl).toHaveBeenCalledWith('account-acc-1/r/a.jpg', 3600)
  })

  it('returns 404 for another account\'s file without signing', async () => {
    getCurrentAccount.mockResolvedValue(ctx())
    const res = await call(['account-acc-2', 'r', 'a.jpg'])
    expect(res.status).toBe(404)
    expect(createSignedUrl).not.toHaveBeenCalled()
  })

  it('returns 404 for dot segments before checking the session', async () => {
    const res = await call(['account-acc-1', '..', 'account-acc-2', 'a.jpg'])
    expect(res.status).toBe(404)
    expect(getCurrentAccount).not.toHaveBeenCalled()
  })

  it('returns 401 without a session', async () => {
    getCurrentAccount.mockRejectedValue(new UnauthorizedError())
    const res = await call(['account-acc-1', 'r', 'a.jpg'])
    expect(res.status).toBe(401)
    expect(createSignedUrl).not.toHaveBeenCalled()
  })

  it('returns 404 when storage refuses to sign', async () => {
    getCurrentAccount.mockResolvedValue(ctx())
    createSignedUrl.mockResolvedValue({ data: null, error: { message: 'Object not found' } })
    const res = await call(['account-acc-1', 'r', 'missing.jpg'])
    expect(res.status).toBe(404)
  })
})

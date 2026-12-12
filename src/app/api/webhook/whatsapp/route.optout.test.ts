import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({
  signatureValid: true,
  applyOptChanges: vi.fn(),
  livePost: vi.fn(),
  afterCallbacks: [] as Array<() => Promise<void> | void>,
}))

vi.mock('next/server', async (orig) => ({
  ...(await orig<typeof import('next/server')>()),
  after: (cb: () => Promise<void> | void) => {
    h.afterCallbacks.push(cb)
  },
}))
vi.mock('@/lib/demo/server-mode', () => ({ isDemoModeServer: async () => false }))
vi.mock('@/lib/whatsapp/webhook-signature', () => ({
  verifyMetaWebhookSignature: () => h.signatureValid,
  verifyTokenMatches: () => true,
}))
vi.mock('@/lib/whatsapp/opt-status', async (orig) => ({
  ...(await orig<typeof import('@/lib/whatsapp/opt-status')>()),
  applyOptChanges: h.applyOptChanges,
}))
vi.mock('@/lib/automations/admin-client', () => ({ supabaseAdmin: () => ({}) }))
vi.mock('@/app/api/whatsapp/webhook/route', () => ({
  GET: vi.fn(),
  POST: (...args: unknown[]) => h.livePost(...args),
}))

import { POST } from './route'

const stopBody = JSON.stringify({
  entry: [
    {
      changes: [
        {
          value: {
            metadata: { phone_number_id: 'pn-1' },
            messages: [{ from: '919871122334', type: 'text', text: { body: 'STOP' } }],
          },
        },
      ],
    },
  ],
})

function req() {
  return new Request('http://localhost/api/webhook/whatsapp', {
    method: 'POST',
    headers: { 'x-hub-signature-256': 'sha256=abc' },
    body: stopBody,
  })
}

describe('live webhook opt-out', () => {
  beforeEach(() => {
    h.signatureValid = true
    h.afterCallbacks.length = 0
    h.applyOptChanges.mockReset()
    h.livePost.mockReset().mockResolvedValue(new Response('{}', { status: 200 }))
  })

  it('applies STOP for a validly signed request', async () => {
    await POST(req())
    for (const cb of h.afterCallbacks) await cb()
    expect(h.applyOptChanges).toHaveBeenCalledTimes(1)
    expect(h.applyOptChanges.mock.calls[0][1]).toEqual([
      { phoneNumberId: 'pn-1', phone: '919871122334', optedOut: true },
    ])
  })

  it('does NOT apply STOP when the signature is invalid, and still forwards for the 401', async () => {
    h.signatureValid = false
    await POST(req())
    for (const cb of h.afterCallbacks) await cb()
    expect(h.applyOptChanges).not.toHaveBeenCalled()
    expect(h.livePost).toHaveBeenCalledTimes(1)
  })
})

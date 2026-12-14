import { describe, expect, it, vi } from 'vitest'

const select = vi.fn(async () => ({ data: [], error: null }))

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ from: () => ({ select }) }),
}))

import { GET } from './route'

function verifyRequest(ip: string) {
  return new Request(
    'https://app.example.com/api/whatsapp/webhook?hub.mode=subscribe&hub.challenge=c&hub.verify_token=wrong',
    { headers: { 'x-real-ip': ip } },
  )
}

describe('GET /api/whatsapp/webhook verify rate limit', () => {
  it('stops decrypting stored tokens after 20 attempts a minute from one IP', async () => {
    for (let i = 0; i < 20; i++) {
      const res = await GET(verifyRequest('198.51.100.7'))
      expect(res.status).toBe(403)
    }
    const limited = await GET(verifyRequest('198.51.100.7'))
    expect(limited.status).toBe(429)
    expect(select).toHaveBeenCalledTimes(20)

    // Another IP is unaffected.
    const other = await GET(verifyRequest('198.51.100.8'))
    expect(other.status).toBe(403)
  })
})

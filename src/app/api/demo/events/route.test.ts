import { EventEmitter } from 'node:events'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const emitter = new EventEmitter()
const isDemoModeServer = vi.fn<() => Promise<boolean>>()

vi.mock('@/lib/demo/server-mode', () => ({
  isDemoModeServer: () => isDemoModeServer(),
}))
vi.mock('@/lib/demo/db', () => ({
  getDemoEvents: () => emitter,
}))

import { GET, maxDuration } from './route'

async function readAll(res: Response): Promise<string> {
  const reader = res.body!.getReader()
  const decoder = new TextDecoder()
  let out = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return out
    out += decoder.decode(value)
  }
}

describe('GET /api/demo/events', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    isDemoModeServer.mockResolvedValue(true)
  })
  afterEach(() => {
    vi.useRealTimers()
    emitter.removeAllListeners()
  })

  it('refuses when demo mode is off', async () => {
    isDemoModeServer.mockResolvedValue(false)
    const res = await GET(new Request('http://x/api/demo/events'))
    expect(res.status).toBe(403)
  })

  it('closes the stream well before the platform timeout', async () => {
    expect(maxDuration).toBeLessThanOrEqual(30)
    const res = await GET(new Request('http://x/api/demo/events'))
    const body = readAll(res)
    emitter.emit('change', { table: 'messages', eventType: 'INSERT', new: {}, old: {} })
    await vi.advanceTimersByTimeAsync(25_000)
    const text = await body
    expect(text.startsWith('retry: 1000')).toBe(true)
    expect(text).toContain('"table":"messages"')
    expect(emitter.listenerCount('change')).toBe(0)
  })
})

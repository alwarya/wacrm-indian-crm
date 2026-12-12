import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { authenticateCron } from './cron-auth'

const req = (headers: Record<string, string> = {}) =>
  new Request('http://localhost/api/automations/cron', { headers })

describe('authenticateCron', () => {
  const saved = { a: process.env.AUTOMATION_CRON_SECRET, c: process.env.CRON_SECRET }
  beforeEach(() => {
    delete process.env.AUTOMATION_CRON_SECRET
    delete process.env.CRON_SECRET
  })
  afterEach(() => {
    if (saved.a === undefined) delete process.env.AUTOMATION_CRON_SECRET
    else process.env.AUTOMATION_CRON_SECRET = saved.a
    if (saved.c === undefined) delete process.env.CRON_SECRET
    else process.env.CRON_SECRET = saved.c
  })

  it('is unconfigured when no secret env var is set', () => {
    expect(authenticateCron(req({ 'x-cron-secret': 'x' }))).toBe('unconfigured')
  })

  it('accepts x-cron-secret against AUTOMATION_CRON_SECRET', () => {
    process.env.AUTOMATION_CRON_SECRET = 'abc123'
    expect(authenticateCron(req({ 'x-cron-secret': 'abc123' }))).toBe('ok')
  })

  it("accepts Vercel's Authorization: Bearer with CRON_SECRET", () => {
    process.env.CRON_SECRET = 'vercel-secret'
    expect(authenticateCron(req({ authorization: 'Bearer vercel-secret' }))).toBe('ok')
  })

  it('accepts a Bearer token that matches AUTOMATION_CRON_SECRET', () => {
    process.env.AUTOMATION_CRON_SECRET = 'abc123'
    expect(authenticateCron(req({ authorization: 'Bearer abc123' }))).toBe('ok')
  })

  it('rejects missing, wrong and different-length secrets', () => {
    process.env.AUTOMATION_CRON_SECRET = 'abc123'
    expect(authenticateCron(req())).toBe('unauthorized')
    expect(authenticateCron(req({ 'x-cron-secret': 'abc124' }))).toBe('unauthorized')
    expect(authenticateCron(req({ authorization: 'Bearer abc' }))).toBe('unauthorized')
    expect(authenticateCron(req({ authorization: 'Basic abc123' }))).toBe('unauthorized')
  })
})

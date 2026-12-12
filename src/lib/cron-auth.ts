import { timingSafeEqual } from 'node:crypto'

export type CronAuthResult = 'ok' | 'unconfigured' | 'unauthorized'

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a)
  const bBuf = Buffer.from(b)
  // Length pre-check is required by timingSafeEqual and leaks only length.
  return aBuf.length === bBuf.length && timingSafeEqual(aBuf, bBuf)
}

/**
 * Authenticates a scheduled-job request.
 *
 * Accepts the shared secret either as `x-cron-secret` (external pingers,
 * GitHub Actions) or as `Authorization: Bearer <secret>` — the only form
 * Vercel Cron can send, populated from the `CRON_SECRET` env var. The
 * secret may be set as `AUTOMATION_CRON_SECRET`, `CRON_SECRET`, or both
 * (use the same value in both to keep one secret to manage).
 */
export function authenticateCron(request: Request): CronAuthResult {
  const secrets = [process.env.AUTOMATION_CRON_SECRET, process.env.CRON_SECRET].filter(
    (s): s is string => Boolean(s)
  )
  if (secrets.length === 0) return 'unconfigured'

  const bearer = /^Bearer\s+(.+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
  const supplied = [request.headers.get('x-cron-secret'), bearer].filter(
    (s): s is string => Boolean(s)
  )

  // Check every pair (no early exit) so timing doesn't depend on which matched.
  let ok = false
  for (const expected of secrets) {
    for (const given of supplied) {
      if (safeEqual(given, expected)) ok = true
    }
  }
  return ok ? 'ok' : 'unauthorized'
}

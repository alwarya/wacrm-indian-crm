import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { isSupabaseConfigured } from '@/lib/demo/mode'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { enforceRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

const CODE_RE = /^WA-[A-Z]{3}-[0-9A-F]{6}$/

/**
 * Called once after a visitor who arrived through `/signup?ref=CODE`
 * has an account. Records who referred them (claim_referral, migration
 * 074). The referrer is credited later, when this account connects
 * WhatsApp (a trigger on whatsapp_config). The database refuses an
 * already-referred account, one older than 7 days, an unknown code
 * and the caller's own code.
 */
export async function POST(request: Request) {
  try {
    const { accountId } = await getCurrentAccount()
    const limited = await enforceRateLimit(`billing:${accountId}`, RATE_LIMITS.billing)
    if (limited) return limited
    // Demo visitors share one fake account, so there is nothing to claim.
    if (!isSupabaseConfigured() || (await isDemoModeServer())) {
      return NextResponse.json({ claimed: false })
    }

    const body = (await request.json().catch(() => null)) as { code?: unknown } | null
    const code = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : ''
    if (!CODE_RE.test(code)) return NextResponse.json({ claimed: false })

    const { data, error } = await (await adminClientForRequest()).rpc('claim_referral', {
      p_account_id: accountId,
      p_code: code,
    })
    if (error) console.error('[referrals] claim failed:', error.message)
    return NextResponse.json({ claimed: !error && data === true })
  } catch (err) {
    return toErrorResponse(err)
  }
}

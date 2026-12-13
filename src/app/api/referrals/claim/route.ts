import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { isSupabaseConfigured } from '@/lib/demo/mode'
import { REFERRAL_REWARD_CREDITS } from '@/lib/referrals/reward'

const CODE_RE = /^WA-[A-Z]{3}-[0-9A-F]{6}$/

/**
 * Called once after a visitor who arrived through `/signup?ref=CODE`
 * has an account. Records who referred them and credits the referrer
 * REFERRAL_REWARD_CREDITS in one transaction (claim_referral, migration
 * 073). The database refuses an already-referred account, one older
 * than 7 days, an unknown code and the caller's own code.
 */
export async function POST(request: Request) {
  try {
    const { accountId } = await getCurrentAccount()
    if (!isSupabaseConfigured()) return NextResponse.json({ claimed: false })

    const body = (await request.json().catch(() => null)) as { code?: unknown } | null
    const code = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : ''
    if (!CODE_RE.test(code)) return NextResponse.json({ claimed: false })

    const { data, error } = await supabaseAdmin().rpc('claim_referral', {
      p_account_id: accountId,
      p_code: code,
      p_reward: REFERRAL_REWARD_CREDITS,
    })
    if (error) console.error('[referrals] claim failed:', error.message)
    return NextResponse.json({ claimed: !error && data === true })
  } catch (err) {
    return toErrorResponse(err)
  }
}

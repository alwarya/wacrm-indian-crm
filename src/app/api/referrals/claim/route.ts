import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { isSupabaseConfigured } from '@/lib/demo/mode'

const CODE_RE = /^WA-[A-Z]{3}-[0-9A-F]{6}$/
/** A referral can only be claimed by a brand-new account. */
const CLAIM_WINDOW_MS = 7 * 24 * 60 * 60 * 1000

/**
 * Called once after a visitor who arrived through `/signup?ref=CODE`
 * has an account. Records who referred them; never changes an existing
 * referral and ignores a code that resolves to the caller's own account.
 */
export async function POST(request: Request) {
  try {
    const { supabase, accountId } = await getCurrentAccount()
    if (!isSupabaseConfigured()) return NextResponse.json({ claimed: false })

    const body = (await request.json().catch(() => null)) as { code?: unknown } | null
    const code = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : ''
    if (!CODE_RE.test(code)) return NextResponse.json({ claimed: false })

    const { data: mine } = await supabase
      .from('accounts')
      .select('referred_by, created_at')
      .eq('id', accountId)
      .maybeSingle()
    if (!mine || mine.referred_by) return NextResponse.json({ claimed: false })
    if (Date.now() - new Date(mine.created_at as string).getTime() > CLAIM_WINDOW_MS) {
      return NextResponse.json({ claimed: false })
    }

    const admin = supabaseAdmin()
    const { data: referrer } = await admin
      .from('accounts')
      .select('id')
      .eq('referral_code', code)
      .maybeSingle()
    if (!referrer || referrer.id === accountId) return NextResponse.json({ claimed: false })

    const { error } = await admin
      .from('accounts')
      .update({ referred_by: referrer.id, referred_at: new Date().toISOString() })
      .eq('id', accountId)
      .is('referred_by', null)
    return NextResponse.json({ claimed: !error })
  } catch (err) {
    return toErrorResponse(err)
  }
}

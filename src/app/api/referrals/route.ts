import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { isSupabaseConfigured } from '@/lib/demo/mode'

export interface ReferralRow {
  id: string
  name: string
  joinedAt: string
}

export interface ReferralSummary {
  /** null until migration 065 has been applied (or in Demo Mode). */
  code: string | null
  referrals: ReferralRow[]
}

const EMPTY: ReferralSummary = { code: null, referrals: [] }

/** The caller's referral code and the accounts that signed up with it. */
export async function GET() {
  try {
    const { supabase, accountId } = await getCurrentAccount()
    if (!isSupabaseConfigured()) return NextResponse.json(EMPTY)

    const { data: own, error } = await supabase
      .from('accounts')
      .select('referral_code')
      .eq('id', accountId)
      .maybeSingle()
    if (error || !own?.referral_code) return NextResponse.json(EMPTY)

    // Referred accounts belong to other tenants, so RLS would hide them;
    // read only their name and sign-up date with the service role.
    const { data: rows } = await supabaseAdmin()
      .from('accounts')
      .select('id, name, referred_at, created_at')
      .eq('referred_by', accountId)
      .order('created_at', { ascending: false })
      .limit(100)

    const referrals: ReferralRow[] = (rows ?? []).map((r) => ({
      id: r.id as string,
      name: (r.name as string) || '—',
      joinedAt: (r.referred_at ?? r.created_at) as string,
    }))
    return NextResponse.json({ code: own.referral_code as string, referrals } satisfies ReferralSummary)
  } catch (err) {
    return toErrorResponse(err)
  }
}

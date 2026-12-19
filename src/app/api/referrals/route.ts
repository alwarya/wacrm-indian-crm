import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { isSupabaseConfigured } from '@/lib/demo/mode'

export interface ReferralRow {
  id: string
  name: string
  joinedAt: string
  /** Credits this sign-up earned under the old 20% credit; 0 if none. */
  credits: number
  /**
   * Term in months of the referred shop's first paid payment (1 or 12),
   * or null until it pays. Decides the cash reward (₹50, or up to ₹600).
   */
  firstPaidTermMonths: number | null
}

export interface CreditTransactionRow {
  id: string
  amount: number
  kind: 'referral_reward' | 'adjustment'
  createdAt: string
  /** Referred business name, for referral rewards. */
  referredName: string | null
  note: string | null
}

export interface ReferralSummary {
  /** null until migration 065 has been applied (or in Demo Mode). */
  code: string | null
  referrals: ReferralRow[]
  /** Current credit balance (sum of the whole ledger). */
  balance: number
  /** Credits earned from referrals, all time. */
  earned: number
  /** Latest ledger entries, newest first. */
  transactions: CreditTransactionRow[]
}

const EMPTY: ReferralSummary = { code: null, referrals: [], balance: 0, earned: 0, transactions: [] }

/** The caller's referral code, its sign-ups and the credits ledger. */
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
    const admin = await adminClientForRequest()
    const [{ data: rows }, ledger, balanceRes, earnedRes] = await Promise.all([
      admin
        .from('accounts')
        .select('id, name, referred_at, created_at')
        .eq('referred_by', accountId)
        .order('created_at', { ascending: false })
        .limit(100),
      // The ledger itself is readable by members (RLS); a missing table
      // (migration 073 not applied) just yields no rows.
      supabase
        .from('credit_transactions')
        .select('id, amount, kind, referred_account_id, note, created_at')
        .eq('account_id', accountId)
        .order('created_at', { ascending: false })
        .limit(100),
      supabase.rpc('account_credit_balance', { p_account_id: accountId }),
      supabase
        .from('credit_transactions')
        .select('amount')
        .eq('account_id', accountId)
        .eq('kind', 'referral_reward'),
    ])

    // First paid payment of each referred shop (other tenants: service role).
    const referredIds = (rows ?? []).map((r) => r.id as string)
    const firstTerm = new Map<string, number>()
    if (referredIds.length > 0) {
      const { data: paidRows } = await admin
        .from('payments')
        .select('account_id, term_months, paid_at')
        .in('account_id', referredIds)
        .eq('status', 'paid')
        .eq('kind', 'plan')
        .order('paid_at', { ascending: true })
      for (const p of paidRows ?? []) {
        const id = p.account_id as string
        if (!firstTerm.has(id)) firstTerm.set(id, Number(p.term_months ?? 1))
      }
    }

    const names = new Map<string, string>()
    for (const r of rows ?? []) names.set(r.id as string, (r.name as string) || '—')

    const ledgerRows = ledger.error ? [] : (ledger.data ?? [])
    const rewardFor = new Map<string, number>()
    for (const t of ledgerRows) {
      if (t.kind === 'referral_reward' && t.referred_account_id) {
        rewardFor.set(t.referred_account_id as string, t.amount as number)
      }
    }

    const referrals: ReferralRow[] = (rows ?? []).map((r) => ({
      id: r.id as string,
      name: names.get(r.id as string) ?? '—',
      joinedAt: (r.referred_at ?? r.created_at) as string,
      credits: rewardFor.get(r.id as string) ?? 0,
      firstPaidTermMonths: firstTerm.get(r.id as string) ?? null,
    }))

    const transactions: CreditTransactionRow[] = ledgerRows.map((t) => ({
      id: t.id as string,
      amount: t.amount as number,
      kind: t.kind as CreditTransactionRow['kind'],
      createdAt: t.created_at as string,
      referredName: t.referred_account_id ? (names.get(t.referred_account_id as string) ?? null) : null,
      note: (t.note as string | null) ?? null,
    }))

    const balance = balanceRes.error ? 0 : Number(balanceRes.data ?? 0)
    const earned = earnedRes.error
      ? 0
      : (earnedRes.data ?? []).reduce((sum, t) => sum + (t.amount as number), 0)

    return NextResponse.json({
      code: own.referral_code as string,
      referrals,
      balance,
      earned,
      transactions,
    } satisfies ReferralSummary)
  } catch (err) {
    return toErrorResponse(err)
  }
}

import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { effectivePlan } from '@/lib/billing/catalogue'
import type { PlanId } from '@/lib/billing/plans'
import { activeGateway } from '@/lib/billing/gateway'
import { isSupabaseConfigured } from '@/lib/demo/mode'

export interface PaymentRow {
  id: string
  kind: 'plan' | 'credits'
  planId: string | null
  termMonths: number | null
  credits: number
  amountPaise: number
  status: 'created' | 'paid'
  createdAt: string
  paidAt: string | null
  razorpayPaymentId: string | null
}

export interface BillingSummary {
  plan: PlanId
  /** When the paid plan ends; null on Starter and during the trial. */
  planExpiresAt: string | null
  /** End of the Pro trial while it's running (and no paid plan); else null. */
  trialEndsAt: string | null
  /** Trial chats left (the welcome credits); only meaningful when not paid. */
  creditBalance: number
  /** False in Demo Mode (no billing data): hide balance warnings. */
  metered: boolean
  /** On Dukaan or Badi Dukaan (not the trial): no per-chat counting at all. */
  paid: boolean
  /** Whether a payment gateway (PhonePe or Razorpay) is configured, i.e. buttons can take payment. */
  paymentsEnabled: boolean
  payments: PaymentRow[]
}

const EMPTY: BillingSummary = {
  plan: 'starter',
  planExpiresAt: null,
  trialEndsAt: null,
  creditBalance: 0,
  metered: false,
  paid: false,
  paymentsEnabled: false,
  payments: [],
}

/** The caller's plan, credit balance and paid orders. */
export async function GET() {
  try {
    const { supabase, accountId } = await getCurrentAccount()
    if (!isSupabaseConfigured()) return NextResponse.json(EMPTY)

    const [acct, balance, payments] = await Promise.all([
      supabase.from('accounts').select('plan_id, plan_expires_at, trial_ends_at').eq('id', accountId).maybeSingle(),
      supabase.rpc('account_credit_balance', { p_account_id: accountId }),
      supabase
        .from('payments')
        .select('id, kind, plan_id, term_months, credits, amount_paise, status, created_at, paid_at, razorpay_payment_id')
        .eq('account_id', accountId)
        .eq('status', 'paid')
        .order('created_at', { ascending: false })
        .limit(50),
    ])

    const now = Date.now()
    const paid = acct.error ? 'starter' : effectivePlan(acct.data?.plan_id, acct.data?.plan_expires_at, now)
    const plan = acct.error ? 'starter' : effectivePlan(acct.data?.plan_id, acct.data?.plan_expires_at, now, acct.data?.trial_ends_at)
    const onTrial = paid === 'starter' && plan === 'pro'
    return NextResponse.json({
      plan,
      planExpiresAt: paid === 'starter' ? null : ((acct.data?.plan_expires_at as string | null) ?? null),
      trialEndsAt: onTrial ? ((acct.data?.trial_ends_at as string | null) ?? null) : null,
      creditBalance: balance.error ? 0 : Number(balance.data ?? 0),
      // Paid plans have no per-chat charge, so nothing is metered for them.
      metered: !balance.error && paid === 'starter',
      paid: paid !== 'starter',
      paymentsEnabled: activeGateway() !== null,
      payments: (payments.error ? [] : (payments.data ?? [])).map((p) => ({
        id: p.id as string,
        kind: p.kind as PaymentRow['kind'],
        planId: (p.plan_id as string | null) ?? null,
        termMonths: (p.term_months as number | null) ?? null,
        credits: p.credits as number,
        amountPaise: p.amount_paise as number,
        status: p.status as PaymentRow['status'],
        createdAt: p.created_at as string,
        paidAt: (p.paid_at as string | null) ?? null,
        razorpayPaymentId: (p.razorpay_payment_id as string | null) ?? null,
      })),
    } satisfies BillingSummary)
  } catch (err) {
    return toErrorResponse(err)
  }
}

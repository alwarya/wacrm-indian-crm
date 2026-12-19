import type { SupabaseClient } from '@supabase/supabase-js'

import { effectivePlan } from './catalogue'
import type { PlanId } from './plans'

export interface CreditStatus {
  plan: PlanId
  balance: number
  /**
   * Broadcasts and AI auto-replies stop when this is true. Only a Free or
   * trial account can run out: its 100 trial chats are the welcome
   * credits. Paid plans have no per-chat charge, so they never run out.
   */
  outOfCredits: boolean
  /** On a paid plan now (Dukaan or Badi Dukaan, not the trial). */
  paid: boolean
  /** False when the account row couldn't be read: callers must not lock anything then. */
  planKnown: boolean
}

/**
 * Plan and credit balance for an account, read with whichever client
 * the caller has (RLS-scoped or service role). Fails open — a lookup
 * error never blocks sending — because a billing hiccup must not stop
 * a shop from talking to its customers.
 */
export async function creditStatus(db: SupabaseClient, accountId: string): Promise<CreditStatus> {
  const [acct, bal] = await Promise.all([
    db.from('accounts').select('plan_id, plan_expires_at, trial_ends_at').eq('id', accountId).maybeSingle(),
    db.rpc('account_credit_balance', { p_account_id: accountId }),
  ])
  const now = Date.now()
  const plan = acct.error || !acct.data
    ? 'starter'
    : effectivePlan(acct.data.plan_id, acct.data.plan_expires_at, now, acct.data.trial_ends_at)
  const paid = !acct.error && !!acct.data && effectivePlan(acct.data.plan_id, acct.data.plan_expires_at, now) !== 'starter'
  const planKnown = !acct.error && !!acct.data
  if (bal.error) return { plan, balance: 0, outOfCredits: false, paid, planKnown }
  const balance = Number(bal.data ?? 0)
  return { plan, balance, outOfCredits: !paid && balance <= 0, paid, planKnown }
}

/**
 * Charges 1 credit per phone with no conversation opened in the last
 * 24 hours (charge_conversations, migration 076). Needs the service-role
 * client. Errors are logged, not thrown: the messages already went out.
 */
export async function chargeConversations(admin: SupabaseClient, accountId: string, phones: string[]): Promise<number> {
  if (phones.length === 0) return 0
  const { data, error } = await admin.rpc('charge_conversations', { p_account_id: accountId, p_phones: phones })
  if (error) {
    console.error('[credits] charge failed:', error.message)
    return 0
  }
  return Number(data ?? 0)
}

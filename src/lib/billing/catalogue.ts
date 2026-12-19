import { GST } from '@/lib/pricing/config'
import { BUSINESS } from '@/lib/legal/business'
import { PLANS, planName, type BillingCycle, type PlanId } from './plans'

/** Months each billing cycle prepays. */
export const TERM_MONTHS: Record<BillingCycle, number> = { monthly: 1, quarterly: 3, yearly: 12 }

/** Months actually charged for each cycle: yearly is 12 months' price, with no discount. */
export const PAID_MONTHS: Record<BillingCycle, number> = { monthly: 1, quarterly: 3, yearly: 12 }

/** Rupee price of a plan for a whole billing term, before GST. */
export function termPriceInr(monthlyInr: number, cycle: BillingCycle): number {
  return monthlyInr * PAID_MONTHS[cycle]
}

/**
 * GST rate checkout adds, in percent. 0 until FolloUp's own GSTIN is
 * set: a business that is not registered under GST may not charge it.
 */
export function gstRatePercent(): number {
  return BUSINESS.gstin ? GST.ratePercent : 0
}

/** GST on an amount in paise, rounded to the paisa. */
export function gstPaise(basePaise: number, ratePercent = gstRatePercent()): number {
  return Math.round((basePaise * ratePercent) / 100)
}

/** Credit packs are no longer sold: FolloUp charges nothing per chat. */
export const CREDIT_PACKS: ReadonlyArray<number> = []

export type PurchasableItem =
  | { kind: 'plan'; planId: Exclude<PlanId, 'starter'>; cycle: BillingCycle }
  | { kind: 'credits'; credits: number }

export interface PricedItem {
  /** Amount charged, in paise (the gateway's unit): base + GST. */
  amountPaise: number
  /** Plan price before GST, in paise. */
  basePaise: number
  /** GST added, in paise; 0 while GST is not charged. */
  gstPaise: number
  /** GST rate used, in percent; 0 while GST is not charged. */
  gstRatePercent: number
  /** Credits delivered on payment. Always 0 now: plans have no per-chat credits. */
  credits: number
  planId: Exclude<PlanId, 'starter'> | null
  termMonths: number | null
}

/**
 * The server-side price of what the customer asked to buy. The client
 * only names the item; the amount always comes from here, so it can't
 * be tampered with. Returns null for anything not on sale.
 */
export function priceItem(item: PurchasableItem): PricedItem | null {
  if (item.kind !== 'plan' || item.cycle === 'quarterly') return null
  const plan = PLANS.find((p) => p.id === item.planId)
  const months = TERM_MONTHS[item.cycle]
  if (!plan || plan.monthlyInr <= 0 || !months) return null
  const basePaise = termPriceInr(plan.monthlyInr, item.cycle) * 100
  const rate = gstRatePercent()
  const gst = gstPaise(basePaise, rate)
  return {
    amountPaise: basePaise + gst,
    basePaise,
    gstPaise: gst,
    gstRatePercent: rate,
    credits: 0,
    planId: item.planId,
    termMonths: months,
  }
}

/** One line for the gateway's order description, e.g. "FolloUp Dukaan plan, 12 months". */
export function orderLabel(priced: PricedItem): string {
  return `FolloUp ${planName(priced.planId)} plan, ${priced.termMonths ?? 1} month${priced.termMonths === 1 ? '' : 's'}`
}

/** Parses an untrusted request body into a purchasable item, or null. */
export function parseItem(body: unknown): PurchasableItem | null {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  if (
    b.kind === 'plan' &&
    (b.planId === 'pro' || b.planId === 'enterprise') &&
    (b.cycle === 'monthly' || b.cycle === 'yearly')
  ) {
    return { kind: 'plan', planId: b.planId, cycle: b.cycle }
  }
  return null
}

/**
 * The plan an account is on right now: a paid plan until it expires,
 * else Dukaan (pro) during the trial, else Free (starter). Mirrors account_plan() (076).
 */
export function effectivePlan(
  planId: string | null | undefined,
  expiresAt: string | null | undefined,
  now = Date.now(),
  trialEndsAt?: string | null,
): PlanId {
  if ((planId === 'pro' || planId === 'enterprise') && expiresAt && new Date(expiresAt).getTime() > now) {
    return planId
  }
  if (trialEndsAt && new Date(trialEndsAt).getTime() > now) return 'pro'
  return 'starter'
}

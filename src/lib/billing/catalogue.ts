import { CREDIT_PRICE_INR, PLANS, type BillingCycle, type PlanId } from './plans'

/** Months each billing cycle prepays. */
export const TERM_MONTHS: Record<BillingCycle, number> = { monthly: 1, quarterly: 3, yearly: 12 }

/** Months actually charged for each cycle: yearly is 2 months free (pay 10, get 12). */
export const PAID_MONTHS: Record<BillingCycle, number> = { monthly: 1, quarterly: 3, yearly: 10 }

/** Rupee price of a plan for a whole billing term. */
export function termPriceInr(monthlyInr: number, cycle: BillingCycle): number {
  return monthlyInr * PAID_MONTHS[cycle]
}

/** Credit top-up packs offered on the Billing page (priced at CREDIT_PRICE_INR). */
export const CREDIT_PACKS: ReadonlyArray<number> = [1000, 5000, 25000]

export type PurchasableItem =
  | { kind: 'plan'; planId: Exclude<PlanId, 'starter'>; cycle: BillingCycle }
  | { kind: 'credits'; credits: number }

export interface PricedItem {
  /** Amount charged, in paise (Razorpay's unit). */
  amountPaise: number
  /** Credits delivered on payment (pack size or the plan's included credits). */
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
  if (item.kind === 'credits') {
    if (!CREDIT_PACKS.includes(item.credits)) return null
    return {
      amountPaise: Math.round(item.credits * CREDIT_PRICE_INR * 100),
      credits: item.credits,
      planId: null,
      termMonths: null,
    }
  }
  const plan = PLANS.find((p) => p.id === item.planId)
  const months = TERM_MONTHS[item.cycle]
  if (!plan || plan.monthlyInr <= 0 || !months) return null
  return {
    amountPaise: termPriceInr(plan.monthlyInr, item.cycle) * 100,
    credits: plan.freeCredits ? Math.round((plan.freeCredits / 12) * months) : 0,
    planId: item.planId,
    termMonths: months,
  }
}

/** Parses an untrusted request body into a purchasable item, or null. */
export function parseItem(body: unknown): PurchasableItem | null {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  if (b.kind === 'credits' && typeof b.credits === 'number' && Number.isInteger(b.credits)) {
    return { kind: 'credits', credits: b.credits }
  }
  if (
    b.kind === 'plan' &&
    (b.planId === 'pro' || b.planId === 'enterprise') &&
    (b.cycle === 'monthly' || b.cycle === 'quarterly' || b.cycle === 'yearly')
  ) {
    return { kind: 'plan', planId: b.planId, cycle: b.cycle }
  }
  return null
}

/**
 * The plan an account is on right now: a paid plan until it expires,
 * else Pro during the trial, else Starter. Mirrors account_plan() (076).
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

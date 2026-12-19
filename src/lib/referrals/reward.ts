import { CHECKOUT, SITE } from '@/lib/pricing/config'

/**
 * Referral credit is gone: the referral is now cash (SITE.referral).
 * Kept at 0 so the app grants no credit. The database still grants 20%
 * until migration 086 is applied (referral_cashback_percent() returns 0
 * there); a test keeps the two equal.
 */
export const REFERRAL_CASHBACK_PERCENT: number = CHECKOUT.referralCashbackPercent

/** No per-chat charge, so credits have no rupee value. Kept for old ledger rows. */
export const creditsToInr = (credits: number): number => credits * CHECKOUT.creditPriceInr

/** Credits a referrer earns from a payment: always 0 now. */
export const referralCashbackCredits = (amountInr: number): number =>
  REFERRAL_CASHBACK_PERCENT > 0 && CHECKOUT.creditPriceInr > 0
    ? Math.floor((amountInr * REFERRAL_CASHBACK_PERCENT) / 100 / CHECKOUT.creditPriceInr)
    : 0

export interface ReferralReward {
  /** Rupees, or the most it can be when upTo is true. */
  inr: number
  /** True for a yearly payment: the owner's rule is "up to ₹600". */
  upTo: boolean
}

/**
 * Cash reward for one referred shop, from the term of its first paid
 * payment: ₹50 for a monthly plan, up to ₹600 when it paid yearly
 * upfront. null until it has paid.
 */
export function referralReward(firstPaidTermMonths: number | null | undefined): ReferralReward | null {
  if (!firstPaidTermMonths) return null
  if (firstPaidTermMonths >= 12) return { inr: SITE.referral.perShopYearlyMaxInr, upTo: true }
  return { inr: SITE.referral.perShopInr, upTo: false }
}

/**
 * Adds the balance after each ledger entry. `rows` are newest first and
 * `balance` is the current balance, so each row's balance is the current
 * balance minus everything newer than it. Works on a truncated page.
 */
export function withRunningBalance<T extends { amount: number }>(
  rows: ReadonlyArray<T>,
  balance: number,
): Array<T & { balanceAfter: number }> {
  let after = balance
  return rows.map((row) => {
    const out = { ...row, balanceAfter: after }
    after -= row.amount
    return out
  })
}

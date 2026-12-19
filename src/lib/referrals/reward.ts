import { CREDIT_PRICE_INR } from '@/lib/billing/plans'
import { CHECKOUT } from '@/lib/pricing/config'

/** Share of a referred business's FIRST payment that its referrer gets
 *  back as credits. The database grants it (referral_cashback_percent()
 *  in migration 081); keep the two equal. Set in src/lib/pricing/config.ts. */
export const REFERRAL_CASHBACK_PERCENT: number = CHECKOUT.referralCashbackPercent

/** Rupee value of a number of credits (1 credit = CREDIT_PRICE_INR). */
export const creditsToInr = (credits: number): number =>
  Math.round(credits * CREDIT_PRICE_INR * 100) / 100

/** Credits a referrer earns when the referred business first pays `amountInr`. */
export const referralCashbackCredits = (amountInr: number): number =>
  Math.floor(Math.round(amountInr * 100) * REFERRAL_CASHBACK_PERCENT / 100 / Math.round(CREDIT_PRICE_INR * 100))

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

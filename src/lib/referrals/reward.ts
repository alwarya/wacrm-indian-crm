import { CREDIT_PRICE_INR } from '@/lib/billing/plans'

/** Conversation credits a business earns for each business that signs up
 *  with its referral code and connects WhatsApp. The database grants it
 *  (referral_reward_credits() in migration 074); keep the two equal. */
export const REFERRAL_REWARD_CREDITS = 2000

/** Rupee value of a number of credits (1 credit = CREDIT_PRICE_INR). */
export const creditsToInr = (credits: number): number =>
  Math.round(credits * CREDIT_PRICE_INR * 100) / 100

/** Credits earned for `signups` referral sign-ups. */
export const referralCredits = (signups: number): number => signups * REFERRAL_REWARD_CREDITS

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

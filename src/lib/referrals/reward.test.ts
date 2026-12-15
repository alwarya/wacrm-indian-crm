import { describe, expect, it } from 'vitest'
import { REFERRAL_CASHBACK_PERCENT, creditsToInr, referralCashbackCredits, withRunningBalance } from './reward'

describe('referral cashback', () => {
  it('is 20% of the first payment, as credits at ₹0.20 each', () => {
    expect(REFERRAL_CASHBACK_PERCENT).toBe(20)
    // ₹949 Pro month -> 949 credits, worth ₹189.80
    expect(referralCashbackCredits(949)).toBe(949)
    expect(creditsToInr(referralCashbackCredits(949))).toBe(189.8)
    expect(referralCashbackCredits(9490)).toBe(9490)
    expect(referralCashbackCredits(200)).toBe(200)
  })
  it('rounds down and never goes below 0', () => {
    expect(referralCashbackCredits(0)).toBe(0)
    expect(referralCashbackCredits(0.99)).toBe(0)
  })
})

describe('withRunningBalance', () => {
  it('gives the balance after each entry, newest first', () => {
    const rows = [{ amount: -500 }, { amount: 2000 }, { amount: 2000 }]
    expect(withRunningBalance(rows, 3500).map((r) => r.balanceAfter)).toEqual([3500, 4000, 2000])
  })

  it('works on a truncated page (older rows missing)', () => {
    expect(withRunningBalance([{ amount: 2000 }], 10000)[0].balanceAfter).toBe(10000)
  })
})

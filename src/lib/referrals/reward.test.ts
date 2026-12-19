import { describe, expect, it } from 'vitest'
import { REFERRAL_CASHBACK_PERCENT, creditsToInr, referralCashbackCredits, referralReward, withRunningBalance } from './reward'

describe('referral reward', () => {
  it('gives no credit any more', () => {
    expect(REFERRAL_CASHBACK_PERCENT).toBe(0)
    expect(referralCashbackCredits(499)).toBe(0)
    expect(creditsToInr(1000)).toBe(0)
  })

  it('is ₹50 for a monthly first payment and up to ₹600 for yearly', () => {
    expect(referralReward(null)).toBeNull()
    expect(referralReward(1)).toEqual({ inr: 50, upTo: false })
    expect(referralReward(12)).toEqual({ inr: 600, upTo: true })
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

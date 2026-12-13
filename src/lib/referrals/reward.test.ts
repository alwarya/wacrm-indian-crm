import { describe, expect, it } from 'vitest'
import { REFERRAL_REWARD_CREDITS, creditsToInr, referralCredits, withRunningBalance } from './reward'

describe('referral reward', () => {
  it('is 2,000 credits, worth ₹400 at ₹0.20 a credit', () => {
    expect(REFERRAL_REWARD_CREDITS).toBe(2000)
    expect(creditsToInr(REFERRAL_REWARD_CREDITS)).toBe(400)
  })
  it('adds up per sign-up', () => {
    expect(referralCredits(0)).toBe(0)
    expect(referralCredits(3)).toBe(6000)
    expect(creditsToInr(referralCredits(3))).toBe(1200)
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

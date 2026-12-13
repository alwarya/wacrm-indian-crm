import { describe, expect, it } from 'vitest'
import { REFERRAL_REWARD_CREDITS, creditsToInr, referralCredits } from './reward'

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

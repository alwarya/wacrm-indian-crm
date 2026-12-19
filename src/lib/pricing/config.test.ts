import { describe, expect, it } from 'vitest'
import { PLANS as LANDING_PLANS, REFERRAL_MONTHLY_INR, REFERRAL_YEARLY_MAX_INR } from '@/components/landing/v2/savings'
import { CREDIT_PRICE_INR, PLANS as CHECKOUT_PLANS } from '@/lib/billing/plans'
import { REFERRAL_CASHBACK_PERCENT } from '@/lib/referrals/reward'
import { offerMessage } from '@/lib/kaka/copy'
import { allowedRupeeAmounts, KAKA_KNOWLEDGE } from '@/lib/kaka/knowledge'
import { CHECKOUT, PENDING_FACTS, priceConflicts, SITE } from './config'

describe('one pricing config', () => {
  it('feeds the landing page data', () => {
    expect(LANDING_PLANS).toEqual(SITE.plans.map((p) => ({ name: p.name, monthly: p.monthlyInr, yearly: p.yearlyInr })))
    expect(REFERRAL_MONTHLY_INR).toBe(SITE.referral.perShopPerMonthInr)
    expect(REFERRAL_YEARLY_MAX_INR).toBe(SITE.referral.perShopYearlyMaxInr)
  })

  it('feeds checkout and the referral reward', () => {
    expect(CHECKOUT_PLANS).toEqual(CHECKOUT.plans)
    expect(CREDIT_PRICE_INR).toBe(CHECKOUT.creditPriceInr)
    expect(REFERRAL_CASHBACK_PERCENT).toBe(CHECKOUT.referralCashbackPercent)
  })

  it('feeds Kaka, who can quote only the site prices', () => {
    expect(KAKA_KNOWLEDGE.pricing.plans.map((p) => p.monthlyInr)).toEqual(SITE.plans.map((p) => p.monthlyInr))
    const allowed = allowedRupeeAmounts()
    for (const p of SITE.plans) expect(allowed.has(p.monthlyInr)).toBe(true)
    // Checkout-only amounts are not quotable while they conflict with the site.
    expect(allowed.has(1999)).toBe(false)
    expect(offerMessage(KAKA_KNOWLEDGE, 'en')).not.toContain('1,999')
  })

  it('keeps Kaka in confirm mode only for facts that are still blank', () => {
    const text = offerMessage(KAKA_KNOWLEDGE, 'en')
    expect(PENDING_FACTS.pricesIncludeGst).toBeNull()
    expect(text).toMatch(/GST/)
    expect(text).toMatch(/confirm/)
  })

  it('lists today\'s conflicts between the site and checkout', () => {
    // Update this list when the owner confirms final prices; it should end up empty.
    expect(priceConflicts()).toEqual([
      'Monthly prices: site ₹499 / ₹999, checkout ₹999 / ₹1999',
      'Plan names: site Muft / Dukaan / Badi Dukaan, checkout Starter / Pro / Enterprise',
      'Per-chat charge: checkout ₹0.2 a credit, site shows none',
      'Referral: site ₹50 a shop a month (up to ₹600 yearly), app 20% of the first payment as credit',
    ])
  })
})

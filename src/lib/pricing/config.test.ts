import { describe, expect, it } from 'vitest'
import { PLANS as LANDING_PLANS, REFERRAL_PER_SHOP_INR, REFERRAL_YEARLY_MAX_INR } from '@/components/landing/v2/savings'
import { priceItem } from '@/lib/billing/catalogue'
import { CREDIT_PRICE_INR, PLANS as CHECKOUT_PLANS, planAllows, planName } from '@/lib/billing/plans'
import { REFERRAL_CASHBACK_PERCENT } from '@/lib/referrals/reward'
import { faqAnswer, offerMessage } from '@/lib/kaka/copy'
import { checkReply } from '@/lib/kaka/guardrails'
import { allowedRupeeAmounts, KAKA_KNOWLEDGE } from '@/lib/kaka/knowledge'
import { buildKakaSystemPrompt } from '@/lib/kaka/system-prompt'
import { AFTER_TRIAL, CHECKOUT, GST, MESSAGE_CHARGES, priceConflicts, SITE, STAFF_LOGINS, SUPPORT } from './config'

describe('one pricing config, from the owner\'s final facts', () => {
  it('has the final plans: Free, Dukaan ₹499, Badi Dukaan ₹999, yearly = 12 months, no discount', () => {
    expect(SITE.plans.map((p) => [p.name, p.monthlyInr, p.yearlyInr])).toEqual([
      ['Free', 0, 0],
      ['Dukaan', 499, 5988],
      ['Badi Dukaan', 999, 11988],
    ])
    expect(GST.included).toBe(false)
    expect(MESSAGE_CHARGES.perChatInr).toBe(0)
    expect(SITE.referral).toEqual({ perShopInr: 50, perShopYearlyMaxInr: 600, payoutDayOfMonth: 7, minPayoutInr: 200 })
    expect(SUPPORT.humanHours.en).toBe('Monday to Saturday, 10 AM to 7 PM IST')
  })

  it('feeds the landing page data', () => {
    expect(LANDING_PLANS).toEqual(SITE.plans.map((p) => ({ name: p.name, monthly: p.monthlyInr, yearly: p.yearlyInr })))
    expect(REFERRAL_PER_SHOP_INR).toBe(SITE.referral.perShopInr)
    expect(REFERRAL_YEARLY_MAX_INR).toBe(SITE.referral.perShopYearlyMaxInr)
  })

  it('feeds checkout: site prices, no per-chat charge, no referral credit', () => {
    expect(CHECKOUT_PLANS).toEqual(CHECKOUT.plans)
    expect(CHECKOUT_PLANS.map((p) => [p.id, planName(p.id), p.monthlyInr])).toEqual([
      ['starter', 'Free', 0],
      ['pro', 'Dukaan', 499],
      ['enterprise', 'Badi Dukaan', 999],
    ])
    expect(CREDIT_PRICE_INR).toBe(0)
    expect(REFERRAL_CASHBACK_PERCENT).toBe(0)
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'monthly' })?.basePaise).toBe(49900)
    expect(priceItem({ kind: 'plan', planId: 'enterprise', cycle: 'yearly' })?.basePaise).toBe(1198800)
  })

  it('has no conflicts left between the site and checkout', () => {
    expect(priceConflicts()).toEqual([])
  })

  it('feeds Kaka, who quotes only these prices and says GST is not charged currently', () => {
    expect(KAKA_KNOWLEDGE.pricing.plans.map((p) => p.monthlyInr)).toEqual(SITE.plans.map((p) => p.monthlyInr))
    const allowed = allowedRupeeAmounts()
    for (const p of SITE.plans) expect(allowed.has(p.monthlyInr)).toBe(true)
    for (const old of [1999, 4990, 9990]) expect(allowed.has(old)).toBe(false)
    for (const lang of ['en', 'hi', 'hl', 'mr'] as const) {
      const text = offerMessage(KAKA_KNOWLEDGE, lang)
      expect(text).toContain('₹499 /')
      expect(text).toContain('₹999 /')
      expect(text).not.toContain('+ GST')
      expect(text).not.toMatch(/muft|\u092e\u0941\u092b\u093c\u094d\u0924|1,999|4,990|9,990|0\.20|20%|months free|महीने फ़्री/i)
      expect(checkReply(text).ok, `${lang}: ${checkReply(text).reasons.join(', ')}`).toBe(true)
    }
  })

  it('keeps Kaka from promising what is not live yet', () => {
    const text = offerMessage(KAKA_KNOWLEDGE, 'en')
    for (const p of SITE.plans) {
      for (const f of p.features.filter((x) => !x.live)) {
        // Listed only in the "not ready yet" line, never as an included item.
        const included = KAKA_KNOWLEDGE.pricing.plans.find((k) => k.id === p.id)!.includes.map((t) => t.en)
        expect(included).not.toContain(f.text.en)
        expect(text).toMatch(/Not ready yet, so I won't promise them/)
      }
    }
    const prompt = buildKakaSystemPrompt('en')
    expect(prompt).toContain('NOT LIVE OR NOT CONFIRMED YET')
    expect(prompt).toContain('Payment reminders')
    expect(prompt).toContain('how and when the referral reward is paid out')
    expect(faqAnswer('referral', KAKA_KNOWLEDGE, 'en')).toMatch(/I'll confirm with the team/)
  })

  it('gives Dukaan 5 and Badi Dukaan 10 staff logins, on top of the owner', () => {
    expect(STAFF_LOGINS).toEqual({ dukaan: 5, badi_dukaan: 10 })
    expect(CHECKOUT_PLANS.map((p) => [p.id, p.maxMembers])).toEqual([['starter', 2], ['pro', 6], ['enterprise', 11]])
    expect(KAKA_KNOWLEDGE.pricing.plans[1].includes.map((t) => t.en)).toContain('Up to 5 staff logins')
    expect(KAKA_KNOWLEDGE.pricing.plans[2].includes.map((t) => t.en)).toContain('Up to 10 staff logins')
    expect(buildKakaSystemPrompt('en')).toContain('how many staff logins the Free plan includes')
  })

  it('keeps Free open after the trial with paid-only features locked', () => {
    expect(planAllows('starter', 'broadcasts')).toBe(false)
    expect(planAllows('pro', 'broadcasts')).toBe(true) // Dukaan, and the 15-day trial
    expect(planAllows('enterprise', 'broadcasts')).toBe(true)
    expect(AFTER_TRIAL.en).toMatch(/stays open/)
    expect(buildKakaSystemPrompt('en')).toContain(AFTER_TRIAL.en)
  })

  it('blocks a reply that says GST is included', () => {
    expect(checkReply('Dukaan is ₹499 a month including GST.').ok).toBe(false)
    expect(checkReply('Dukaan ₹499, GST included.').ok).toBe(false)
    expect(checkReply('Dukaan ₹499 per month, GST not charged currently.').ok).toBe(true)
  })
})

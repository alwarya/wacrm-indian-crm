import { createHmac } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { CREDIT_PACKS, effectivePlan, gstPaise, parseItem, priceItem } from './catalogue'
import { verifyCheckoutSignature, verifyWebhookSignature } from './razorpay'

describe('priceItem', () => {
  it('prices plans at the site prices before GST, prepaid for the term', () => {
    // No GSTIN set yet, so no GST is added.
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'monthly' })).toEqual({
      amountPaise: 49900, basePaise: 49900, gstPaise: 0, gstRatePercent: 0, credits: 0, planId: 'pro', termMonths: 1,
    })
    // Yearly is 12 months' price, no discount.
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'yearly' })?.amountPaise).toBe(499 * 12 * 100)
    expect(priceItem({ kind: 'plan', planId: 'enterprise', cycle: 'monthly' })?.amountPaise).toBe(99900)
    expect(priceItem({ kind: 'plan', planId: 'enterprise', cycle: 'yearly' })?.amountPaise).toBe(999 * 12 * 100)
  })

  it('sells no quarterly plan and no credit packs', () => {
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'quarterly' })).toBeNull()
    expect(CREDIT_PACKS).toEqual([])
    expect(priceItem({ kind: 'credits', credits: 1000 })).toBeNull()
  })

  it('works out GST on top of the price', () => {
    expect(gstPaise(49900, 18)).toBe(8982)
    expect(gstPaise(99900 * 12, 18)).toBe(215784)
    expect(gstPaise(49900, 0)).toBe(0)
  })
})

describe('parseItem', () => {
  it('accepts only known shapes', () => {
    expect(parseItem({ kind: 'plan', planId: 'pro', cycle: 'yearly' })).toEqual({ kind: 'plan', planId: 'pro', cycle: 'yearly' })
    expect(parseItem({ kind: 'plan', planId: 'starter', cycle: 'yearly' })).toBeNull()
    expect(parseItem({ kind: 'plan', planId: 'pro', cycle: 'quarterly' })).toBeNull()
    expect(parseItem({ kind: 'plan', planId: 'pro', cycle: 'weekly' })).toBeNull()
    expect(parseItem({ kind: 'credits', credits: 5000 })).toBeNull()
    expect(parseItem(null)).toBeNull()
  })
})

describe('effectivePlan', () => {
  const now = Date.parse('2026-12-13T00:00:00Z')
  it('is the paid plan until it expires, then Starter', () => {
    expect(effectivePlan('pro', '2027-01-13T00:00:00Z', now)).toBe('pro')
    expect(effectivePlan('pro', '2026-12-01T00:00:00Z', now)).toBe('starter')
    expect(effectivePlan('enterprise', null, now)).toBe('starter')
    expect(effectivePlan(null, null, now)).toBe('starter')
  })
})

describe('Razorpay signatures', () => {
  const secret = 'test_secret'
  it('verifies the checkout signature over order_id|payment_id', () => {
    const sig = createHmac('sha256', secret).update('order_1|pay_1').digest('hex')
    expect(verifyCheckoutSignature(secret, 'order_1', 'pay_1', sig)).toBe(true)
    expect(verifyCheckoutSignature(secret, 'order_1', 'pay_2', sig)).toBe(false)
    expect(verifyCheckoutSignature(secret, 'order_1', 'pay_1', 'short')).toBe(false)
  })

  it('verifies the webhook signature over the raw body', () => {
    const body = '{"event":"order.paid"}'
    const sig = createHmac('sha256', secret).update(body).digest('hex')
    expect(verifyWebhookSignature(secret, body, sig)).toBe(true)
    expect(verifyWebhookSignature(secret, body + ' ', sig)).toBe(false)
    expect(verifyWebhookSignature(secret, body, null)).toBe(false)
    expect(verifyWebhookSignature('', body, sig)).toBe(false)
  })
})

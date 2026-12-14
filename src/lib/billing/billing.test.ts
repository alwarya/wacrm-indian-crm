import { createHmac } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { CREDIT_PACKS, effectivePlan, parseItem, priceItem } from './catalogue'
import { verifyCheckoutSignature, verifyWebhookSignature } from './razorpay'

describe('priceItem', () => {
  it('prices plans from the plan catalogue, prepaid for the term', () => {
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'monthly' })).toEqual({
      amountPaise: 91700, credits: 1000, planId: 'pro', termMonths: 1,
    })
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'yearly' })?.amountPaise).toBe(917 * 10 * 100)
    expect(priceItem({ kind: 'plan', planId: 'pro', cycle: 'yearly' })?.credits).toBe(12000)
    expect(priceItem({ kind: 'plan', planId: 'enterprise', cycle: 'quarterly' })).toEqual({
      amountPaise: 1999 * 3 * 100, credits: 0, planId: 'enterprise', termMonths: 3,
    })
  })

  it('prices credit packs at ₹0.20 a credit and refuses other sizes', () => {
    expect(priceItem({ kind: 'credits', credits: 1000 })?.amountPaise).toBe(20000)
    expect(priceItem({ kind: 'credits', credits: 25000 })?.amountPaise).toBe(500000)
    expect(priceItem({ kind: 'credits', credits: 7 })).toBeNull()
    for (const pack of CREDIT_PACKS) expect(priceItem({ kind: 'credits', credits: pack })!.amountPaise).toBeGreaterThanOrEqual(100)
  })
})

describe('parseItem', () => {
  it('accepts only known shapes', () => {
    expect(parseItem({ kind: 'plan', planId: 'pro', cycle: 'yearly' })).toEqual({ kind: 'plan', planId: 'pro', cycle: 'yearly' })
    expect(parseItem({ kind: 'plan', planId: 'starter', cycle: 'yearly' })).toBeNull()
    expect(parseItem({ kind: 'plan', planId: 'pro', cycle: 'weekly' })).toBeNull()
    expect(parseItem({ kind: 'credits', credits: 1.5 })).toBeNull()
    expect(parseItem({ kind: 'credits', credits: 5000, amount: 1 })).toEqual({ kind: 'credits', credits: 5000 })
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

import { describe, expect, it } from 'vitest'
import { BUSINESS_LABELS, ONB, REMINDER_LABELS } from './copy'
import {
  applyStep,
  BUSINESS_TYPES,
  emptyProgress,
  ONBOARDING_STEPS,
  readyToGoLive,
  REMINDER_PREFS,
  resumeStep,
  UI_LANGS,
  validateStep,
} from './steps'

describe('validateStep', () => {
  it('needs a business type, and words for "something else"', () => {
    expect(validateStep('business', {})).toEqual({ ok: false, errors: { type: 'pickBusiness' } })
    expect(validateStep('business', { type: 'other', otherText: '' })).toMatchObject({ ok: false })
    expect(validateStep('business', { type: 'other', otherText: 'Jewellery' })).toEqual({
      ok: true,
      value: { type: 'other', otherText: 'Jewellery' },
    })
    expect(validateStep('business', { type: 'salon' })).toEqual({ ok: true, value: { type: 'salon', otherText: null } })
  })

  it('reports every missing shop field at once', () => {
    const r = validateStep('shop', { shopName: ' ', ownerName: 'R', city: '' })
    expect(r).toEqual({ ok: false, errors: { shopName: 'shopName', ownerName: 'ownerName', city: 'city' } })
    expect(validateStep('shop', { shopName: 'Sharma Store', ownerName: 'Ramesh', city: 'Nagpur' }).ok).toBe(true)
  })

  it('accepts Indian mobiles in any common format and rejects others', () => {
    expect(validateStep('whatsapp', { number: '98765 43210', replyLang: 'hi' })).toEqual({
      ok: true,
      value: { number: '+919876543210', replyLang: 'hi' },
    })
    expect(validateStep('whatsapp', { number: '+91 98765-43210', replyLang: 'mr' }).ok).toBe(true)
    expect(validateStep('whatsapp', { number: '12345', replyLang: 'xx' })).toEqual({
      ok: false,
      errors: { number: 'number', replyLang: 'replyLang' },
    })
  })

  it('cleans catalogue rows, keeps unpriced items and flags bad prices', () => {
    expect(
      validateStep('catalogue', {
        items: [
          { name: 'Haircut', price: '₹250' },
          { name: '', price: '' },
          { name: 'Beard trim', price: '' },
        ],
      }),
    ).toEqual({ ok: true, value: { items: [{ name: 'Haircut', price: 250 }, { name: 'Beard trim', price: null }] } })
    expect(validateStep('catalogue', { items: [{ name: 'Atta', price: 'abc' }] })).toEqual({
      ok: false,
      errors: { 'items.0.price': 'itemPrice' },
    })
    expect(validateStep('catalogue', { items: [] })).toEqual({ ok: false, errors: { items: 'noItems' } })
  })

  it('needs a reminder choice', () => {
    expect(validateStep('reminders', { pref: 'after_3_days' }).ok).toBe(true)
    expect(validateStep('reminders', { pref: 'daily' }).ok).toBe(false)
  })
})

describe('save and resume', () => {
  it('resumes at the first open step and allows skipping optional ones', () => {
    let p = emptyProgress()
    expect(resumeStep(p)).toBe('business')
    p = applyStep(p, 'business', { skipped: false, value: { type: 'kirana', otherText: null } })
    p = applyStep(p, 'shop', { skipped: false, value: { shopName: 'A', ownerName: 'B', city: 'C' } })
    expect(resumeStep(p)).toBe('whatsapp')
    p = applyStep(p, 'whatsapp', { skipped: false, value: { number: '+919876543210', replyLang: 'hl' } })
    p = applyStep(p, 'catalogue', { skipped: true })
    expect(resumeStep(p)).toBe('reminders')
    expect(readyToGoLive(p)).toBe(false)
    p = applyStep(p, 'reminders', { skipped: true })
    expect(readyToGoLive(p)).toBe(true)
    expect(resumeStep(p)).toBe('golive')
    expect(p.skippedSteps).toEqual(['catalogue', 'reminders'])
  })

  it('moves a skipped step to done when it is answered later', () => {
    let p = applyStep(emptyProgress(), 'catalogue', { skipped: true })
    p = applyStep(p, 'catalogue', { skipped: false, value: { items: [{ name: 'Atta', price: 50 }] } })
    expect(p.skippedSteps).toEqual([])
    expect(p.doneSteps).toEqual(['catalogue'])
    expect(p.data.catalogue?.items).toHaveLength(1)
  })
})

describe('copy', () => {
  it('has every step, label and error in all three languages', () => {
    for (const lang of UI_LANGS) {
      for (const step of ONBOARDING_STEPS) {
        expect(ONB[step].title[lang]).toBeTruthy()
        expect(ONB[step].why[lang]).toBeTruthy()
      }
      for (const b of BUSINESS_TYPES) expect(BUSINESS_LABELS[b][lang]).toBeTruthy()
      for (const r of REMINDER_PREFS) expect(REMINDER_LABELS[r][lang]).toBeTruthy()
      for (const e of Object.values(ONB.errors)) expect(e[lang]).toBeTruthy()
    }
  })
})

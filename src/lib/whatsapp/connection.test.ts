import { describe, expect, it } from 'vitest'

import { hasSavedWhatsAppNumber } from './connection'

describe('hasSavedWhatsAppNumber', () => {
  it('is false when no config row exists', () => {
    expect(hasSavedWhatsAppNumber(null)).toBe(false)
    expect(hasSavedWhatsAppNumber(undefined)).toBe(false)
  })

  it('is false when the row has no phone number ID', () => {
    expect(hasSavedWhatsAppNumber({ phone_number_id: null })).toBe(false)
    expect(hasSavedWhatsAppNumber({ phone_number_id: '  ' })).toBe(false)
  })

  it('is true for a saved number even when the status column says disconnected', () => {
    const row = { phone_number_id: 'pn-1', status: 'disconnected' }
    expect(hasSavedWhatsAppNumber(row)).toBe(true)
  })
})

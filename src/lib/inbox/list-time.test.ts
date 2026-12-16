import { describe, expect, it } from 'vitest'
import { chatListTime } from './list-time'

const now = new Date(2026, 11, 16, 18, 0)

describe('chatListTime', () => {
  it('shows the clock time for today', () => {
    expect(chatListTime(new Date(2026, 11, 16, 16, 12).toISOString(), 'en', now)).toBe('4:12 pm')
  })
  it('says Yesterday, then a weekday, then a short date', () => {
    expect(chatListTime(new Date(2026, 11, 15, 9, 0).toISOString(), 'en', now)).toBe('Yesterday')
    expect(chatListTime(new Date(2026, 11, 12, 9, 0).toISOString(), 'en', now)).toBe('Sat')
    expect(chatListTime(new Date(2026, 10, 2, 9, 0).toISOString(), 'en', now)).toBe('02/11/26')
  })
  it('keeps 0-9 digits in Marathi', () => {
    expect(chatListTime(new Date(2026, 10, 2, 9, 0).toISOString(), 'mr', now)).toMatch(/^[0-9/]+$/)
  })
  it('returns nothing for a missing time', () => {
    expect(chatListTime(null, 'en', now)).toBe('')
  })
})

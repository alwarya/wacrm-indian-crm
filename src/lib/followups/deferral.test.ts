import { describe, expect, it } from 'vitest'
import { parseDeferral } from './deferral'

// 17 Dec 2026, 11:00 India time.
const NOW = new Date('2026-12-17T05:30:00Z')

/** The India-time calendar day of a result, as YYYY-MM-DD. */
function istDay(date: Date | null): string | null {
  if (!date) return null
  return new Date(date.getTime() + 330 * 60_000).toISOString().slice(0, 10)
}

describe('parseDeferral', () => {
  it('reads "not now, March" as 1 March next year at 10:00 India time', () => {
    const date = parseDeferral('Not now, March', NOW)
    expect(date?.toISOString()).toBe('2027-03-01T04:30:00.000Z')
  })

  it('takes a day next to the month', () => {
    expect(istDay(parseDeferral('abhi nahi, 15 march ko call karna', NOW))).toBe('2027-03-15')
    expect(istDay(parseDeferral('call me after march 5th', NOW))).toBe('2027-03-05')
  })

  it('ignores numbers that are not next to the month', () => {
    expect(istDay(parseDeferral('not now, march me 10 piece lenge', NOW))).toBe('2027-03-01')
  })

  it('understands relative phrases in English and Hinglish', () => {
    expect(istDay(parseDeferral('next week please', NOW))).toBe('2026-12-24')
    expect(istDay(parseDeferral('abhi nahi, agle mahine', NOW))).toBe('2027-01-01')
    expect(istDay(parseDeferral('call me after 2 weeks', NOW))).toBe('2026-12-31')
    expect(istDay(parseDeferral('do mahine baad', NOW))).toBe('2027-02-17')
    expect(istDay(parseDeferral('later, in 10 days', NOW))).toBe('2026-12-27')
    expect(istDay(parseDeferral('kal baat karte hain, abhi busy', NOW))).toBe('2026-12-18')
  })

  it('understands Hindi month names', () => {
    expect(istDay(parseDeferral('अभी नहीं, मार्च में', NOW))).toBe('2027-03-01')
  })

  it('treats "may" as a month only when it plainly is one', () => {
    expect(parseDeferral('may be later', NOW)).toBeNull()
    expect(istDay(parseDeferral('not now, in may', NOW))).toBe('2027-05-01')
    expect(istDay(parseDeferral('may me lenge, abhi nahi', NOW))).toBe('2027-05-01')
  })

  it('needs a "later" cue', () => {
    expect(parseDeferral('March', NOW)).toBeNull()
    expect(parseDeferral('Delivery 5 March ok', NOW)).toBeNull()
  })

  it('does not read a question about stock as "come back later"', () => {
    expect(parseDeferral('Is it available in March?', NOW)).toBeNull()
    expect(istDay(parseDeferral('not now, can you message me in March?', NOW))).toBe('2027-03-01')
  })

  it('returns null when it is unsure', () => {
    expect(parseDeferral('not now, December', NOW)).toBeNull()
    expect(parseDeferral('later, between March and April', NOW)).toBeNull()
    expect(parseDeferral('ok thanks', NOW)).toBeNull()
    expect(parseDeferral('', NOW)).toBeNull()
    expect(parseDeferral(null, NOW)).toBeNull()
  })

  it('takes a later day in the current month', () => {
    expect(istDay(parseDeferral('not now, call me 28 december', NOW))).toBe('2026-12-28')
  })
})

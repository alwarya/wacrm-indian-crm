import { describe, expect, it } from 'vitest'

import {
  FESTIVALS,
  TIP_COUNT,
  dayPart,
  istDateKey,
  tipIndex,
  upcomingFestival,
} from './festivals'

// 16 Dec 2026, 09:05 IST = 03:35 UTC
const MORNING = Date.UTC(2026, 11, 16, 3, 35)

describe('festivals', () => {
  it('is sorted by date', () => {
    const dates = FESTIVALS.map((f) => f.date)
    expect([...dates].sort()).toEqual(dates)
  })

  it('finds the next festival inside the window', () => {
    expect(upcomingFestival(MORNING)).toEqual({ key: 'christmas', days: 9 })
  })

  it('counts the festival day itself as 0', () => {
    // 25 Dec 2026, 00:30 IST is still 24 Dec in UTC
    expect(upcomingFestival(Date.UTC(2026, 11, 24, 19, 0))).toEqual({ key: 'christmas', days: 0 })
  })

  it('shows nothing when the next festival is far away', () => {
    // 1 Feb 2027: next is Shivaratri on 6 Mar
    expect(upcomingFestival(Date.UTC(2027, 1, 1, 6))).toBeNull()
  })

  it('still has festivals listed for the next six months', () => {
    // Fails in mid 2027 as a reminder to add 2028 dates.
    const last = FESTIVALS[FESTIVALS.length - 1].date
    const sixMonths = istDateKey(Date.now() + 182 * 86_400_000)
    expect(last >= sixMonths).toBe(true)
  })
})

describe('greeting helpers', () => {
  it('uses Indian time for the part of day', () => {
    expect(dayPart(MORNING)).toBe('morning')
    expect(dayPart(Date.UTC(2026, 11, 16, 9))).toBe('afternoon') // 14:30 IST
    expect(dayPart(Date.UTC(2026, 11, 16, 14))).toBe('evening') // 19:30 IST
    expect(dayPart(Date.UTC(2026, 11, 15, 20))).toBe('evening') // 01:30 IST
  })

  it('keeps one tip for the whole IST day', () => {
    const early = Date.UTC(2026, 11, 15, 19) // 00:30 IST 16 Dec
    const late = Date.UTC(2026, 11, 16, 18) // 23:30 IST 16 Dec
    expect(tipIndex(early)).toBe(tipIndex(late))
    expect(tipIndex(late + 3_600_000)).not.toBe(tipIndex(late))
    expect(tipIndex(MORNING)).toBeGreaterThanOrEqual(0)
    expect(tipIndex(MORNING)).toBeLessThan(TIP_COUNT)
  })
})

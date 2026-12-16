// Festivals and greetings for the dashboard home card. Everything here works
// in Indian time (Asia/Kolkata), whatever the browser's time zone is.

export type FestivalKey =
  | 'christmas'
  | 'newYear'
  | 'sankranti'
  | 'republicDay'
  | 'shivaratri'
  | 'eid'
  | 'holi'
  | 'gudiPadwa'
  | 'ramNavami'
  | 'akshayaTritiya'
  | 'bakrid'
  | 'independenceDay'
  | 'rakhi'
  | 'janmashtami'
  | 'ganesh'
  | 'navratri'
  | 'dussehra'
  | 'dhanteras'
  | 'diwali'

// Dates (IST) from published 2027 festival calendars. Eid dates depend on the
// moon and can move by a day. Add the next year's dates before this list runs
// out (the last entry is Christmas 2027); a test fails when it is close.
export const FESTIVALS: ReadonlyArray<{ key: FestivalKey; date: string }> = [
  { key: 'christmas', date: '2026-12-25' },
  { key: 'newYear', date: '2027-01-01' },
  { key: 'sankranti', date: '2027-01-15' },
  { key: 'republicDay', date: '2027-01-26' },
  { key: 'shivaratri', date: '2027-03-06' },
  { key: 'eid', date: '2027-03-10' },
  { key: 'holi', date: '2027-03-22' },
  { key: 'gudiPadwa', date: '2027-04-07' },
  { key: 'ramNavami', date: '2027-04-15' },
  { key: 'akshayaTritiya', date: '2027-05-09' },
  { key: 'bakrid', date: '2027-05-17' },
  { key: 'independenceDay', date: '2027-08-15' },
  { key: 'rakhi', date: '2027-08-17' },
  { key: 'janmashtami', date: '2027-08-25' },
  { key: 'ganesh', date: '2027-09-04' },
  { key: 'navratri', date: '2027-09-30' },
  { key: 'dussehra', date: '2027-10-09' },
  { key: 'dhanteras', date: '2027-10-27' },
  { key: 'diwali', date: '2027-10-29' },
  { key: 'christmas', date: '2027-12-25' },
]

/** Show the festival line only when the festival is this close. */
export const FESTIVAL_WINDOW_DAYS = 21

export const TIP_COUNT = 8

/** YYYY-MM-DD for the given instant in India. */
export function istDateKey(ms: number): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(ms))
}

export function istHour(ms: number): number {
  const h = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hourCycle: 'h23',
  }).format(new Date(ms))
  return Number.parseInt(h, 10) || 0
}

function dayNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number)
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000)
}

export type DayPart = 'morning' | 'afternoon' | 'evening'

export function dayPart(ms: number): DayPart {
  const h = istHour(ms)
  if (h >= 4 && h < 12) return 'morning'
  if (h >= 12 && h < 17) return 'afternoon'
  return 'evening'
}

/** The next festival within the window (today counts, with days = 0). */
export function upcomingFestival(
  ms: number,
  windowDays = FESTIVAL_WINDOW_DAYS,
): { key: FestivalKey; days: number } | null {
  const today = dayNumber(istDateKey(ms))
  for (const f of FESTIVALS) {
    const days = dayNumber(f.date) - today
    if (days < 0) continue
    return days <= windowDays ? { key: f.key, days } : null
  }
  return null
}

/** Same tip all day in India, a different one the next day. */
export function tipIndex(ms: number): number {
  return ((dayNumber(istDateKey(ms)) % TIP_COUNT) + TIP_COUNT) % TIP_COUNT
}

const INTL_LOCALE: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
}

/** "Wednesday, 16 Dec" in the user's language, Indian date. Digits stay
 *  0-9 (Marathi would default to Devanagari digits, unlike the rest of the app). */
export function formatToday(ms: number, locale: string): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, {
    numberingSystem: 'latn',
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  }).format(new Date(ms))
}

// ============================================================
// "Not now, March" — reading a customer's "later" reply.
//
// When a shop chases a quote, a customer often answers with when to
// come back: "not now, March", "abhi nahi, agle mahine", "call me after
// 2 weeks". Chasing them every day after that is what makes customers
// block a number. `parseDeferral` turns such a reply into the date to
// follow up on, so the quote's follow-up moves there instead.
//
// Deliberately narrow: it needs BOTH a "later" cue and a time phrase,
// and returns null whenever it isn't sure. A missed reply only means
// the follow-up stays where it was; a wrong one would hide a lead.
// ============================================================

/** Follow-ups land at 10:00 India time on the chosen day. */
const FOLLOW_UP_HOUR_IST = 10
const IST_OFFSET_MINUTES = 330

/** Never push a follow-up further out than this. */
const MAX_DAYS_AHEAD = 400

const MONTHS: [RegExp, number][] = [
  [/\b(jan|january|janvari|janwari)\b|जनवरी/, 0],
  [/\b(feb|february|farvari|farwari|febuary)\b|फरवरी/, 1],
  [/\b(mar|march)\b|मार्च/, 2],
  [/\b(apr|april|aprail|aprel)\b|अप्रैल|एप्रिल/, 3],
  // "may" is an ordinary English word ("may be later"), so only as a month
  // after "in/after/next/by/from" or before "me/mein/month".
  [/\b(in|after|next|by|from|till|until)\s+may\b|\bmay\s+(me|mein|main|month)\b|\bmai\s+(me|mein|main)\b|(?:^|[\s,.])मई(?=[\s,.]|$)/, 4],
  [/\b(jun|june)\b|जून/, 5],
  [/\b(jul|july|julai)\b|जुलाई/, 6],
  [/\b(aug|august|agast)\b|अगस्त|ऑगस्ट/, 7],
  [/\b(sep|sept|september|sitambar)\b|सितंबर|सितम्बर|सप्टेंबर/, 8],
  [/\b(oct|october|aktubar)\b|अक्टूबर|अक्तूबर|ऑक्टोबर/, 9],
  [/\b(nov|november|navambar)\b|नवंबर|नवम्बर|नोव्हेंबर/, 10],
  [/\b(dec|december|disambar)\b|दिसंबर|दिसम्बर|डिसेंबर/, 11],
]

/** A clear "not now". Needed when the reply is a question, where a looser
 *  cue ("in March?") usually asks about stock or delivery instead. */
const STRONG_LATER_CUE =
  /\b(not now|not right now|not yet|later|abhi nahi|abhi nhi|abhi nahin|abi nahi|baad me|baad mein|baad main|bad me|baadme|postpone|call me|message me|ping me|contact me|remind me)\b|अभी नहीं|बाद में/

/** A "come back later" cue. Without one, a date in a reply is more likely
 *  a delivery date or a question than a request to wait. */
const LATER_CUE =
  /\b(not now|not right now|not yet|later|abhi nahi|abhi nhi|abhi nahin|abi nahi|baad|baad me|baad mein|baad main|bad me|baadme|next|after|ke baad|tak|wait|hold|busy|postpone|call me|message me|msg me|ping me|contact me|remind me|then|in)\b|अभी नहीं|बाद में|के बाद|अगले|पुढच्या|नंतर/

const NUMBER_WORDS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, a: 1, an: 1,
  ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, saat: 7, aath: 8,
}

const UNIT_DAYS: Record<string, number> = {
  day: 1, days: 1, din: 1,
  week: 7, weeks: 7, hafte: 7, hafta: 7, hafton: 7, saptah: 7,
}
const UNIT_MONTHS = new Set(['month', 'months', 'mahina', 'mahine', 'mahino', 'mahinon'])

/** Year, month and day of `date` as seen in India. */
function istParts(date: Date): { y: number; m: number; d: number } {
  const shifted = new Date(date.getTime() + IST_OFFSET_MINUTES * 60_000)
  return { y: shifted.getUTCFullYear(), m: shifted.getUTCMonth(), d: shifted.getUTCDate() }
}

/** 10:00 India time on the given calendar day, as a UTC instant. */
function atFollowUpHour(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m, d, FOLLOW_UP_HOUR_IST, 0) - IST_OFFSET_MINUTES * 60_000)
}

function addDaysIst(now: Date, days: number): Date {
  const { y, m, d } = istParts(now)
  return atFollowUpHour(y, m, d + days)
}

function toNumber(token: string): number | null {
  if (/^\d{1,3}$/.test(token)) return Number(token)
  return NUMBER_WORDS[token] ?? null
}

function relativeDate(text: string, now: Date): Date | null {
  if (/\b(next|agle|agla)\s+(week|hafte|hafta)\b|अगले हफ्ते|अगले सप्ताह|पुढच्या आठवड्यात/.test(text)) {
    return addDaysIst(now, 7)
  }
  if (/\b(next|agle|agla)\s+(month|mahine|mahina)\b|अगले महीने|पुढच्या महिन्यात/.test(text)) {
    const { y, m } = istParts(now)
    return atFollowUpHour(y, m + 1, 1)
  }
  if (/\b(tomorrow|tmrw|kal)\b|(?:^|[\s,.])(कल|उद्या)(?=[\s,.]|$)/.test(text)) return addDaysIst(now, 1)

  // "after 2 weeks", "in 10 days", "2 hafte baad", "do mahine baad"
  const m = text.match(
    /\b(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|an?|ek|do|teen|chaa?r|paa?nch|chhe|saat|aath)\s+(days?|din|weeks?|hafte|hafta|hafton|saptah|months?|mahina|mahine|mahino|mahinon)\b/,
  )
  if (m) {
    const n = toNumber(m[1])
    if (!n || n <= 0) return null
    const unit = m[2]
    if (UNIT_MONTHS.has(unit)) {
      const { y, m: month, d } = istParts(now)
      return atFollowUpHour(y, month + n, d)
    }
    const perUnit = UNIT_DAYS[unit]
    return perUnit ? addDaysIst(now, n * perUnit) : null
  }
  return null
}

function monthDate(text: string, now: Date): Date | null {
  const found = MONTHS.filter(([re]) => re.test(text))
  // Two different months in one reply ("between March and April") is too
  // vague to act on.
  if (found.length !== 1) return null
  const month = found[0][1]

  // Optional day right next to the month word: "5 March", "5th of march",
  // "March 5", "march 5th". A number elsewhere ("10 piece") is not a day.
  let day: number | null = null
  const helpers = new Set(['in', 'after', 'next', 'by', 'from', 'till', 'until', 'me', 'mein', 'main', 'month'])
  const word = (text.match(found[0][0])?.[0] ?? '')
    .replace(/^[\s,.]+|[\s,.]+$/g, '')
    .split(/\s+/)
    .find((tok) => tok && !helpers.has(tok))
  if (word) {
    const w = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const dayMatch =
      text.match(new RegExp(`(?:^|\\D)(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${w}`)) ??
      text.match(new RegExp(`${w}\\s+(\\d{1,2})(?:st|nd|rd|th)?(?!\\d)`))
    if (dayMatch) {
      const n = Number(dayMatch[1])
      if (n >= 1 && n <= 31) day = n
    }
  }

  const { y, m: currentMonth, d: currentDay } = istParts(now)
  if (month === currentMonth) {
    // "December" said in December: later this month, or next year? Too
    // unclear without a day; with a day, only a date still ahead counts.
    if (day === null || day <= currentDay) return null
    return atFollowUpHour(y, month, day)
  }
  const year = month > currentMonth ? y : y + 1
  return atFollowUpHour(year, month, day ?? 1)
}

/**
 * The date a customer asked to be followed up on, or null. `now` is the
 * moment the reply arrived. The result is always in the future and at
 * most ~13 months out, at 10:00 India time.
 */
export function parseDeferral(text: string | null | undefined, now: Date = new Date()): Date | null {
  if (!text) return null
  const lower = text.toLowerCase().replace(/\s+/g, ' ').trim()
  if (!lower || !LATER_CUE.test(lower)) return null
  if (lower.includes('?') && !STRONG_LATER_CUE.test(lower)) return null

  const date = relativeDate(lower, now) ?? monthDate(lower, now)
  if (!date || Number.isNaN(date.getTime())) return null
  const ms = date.getTime() - now.getTime()
  if (ms <= 0 || ms > MAX_DAYS_AHEAD * 86_400_000) return null
  return date
}

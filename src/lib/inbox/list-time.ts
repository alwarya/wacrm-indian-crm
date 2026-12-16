/**
 * The time on a chat list row, the way WhatsApp shows it: "4:12 pm" today,
 * "Yesterday", a weekday within the last week, then "12/12/26".
 * Shorter than "about 2 hours", so the message preview keeps its room.
 */
export function chatListTime(iso: string | null | undefined, locale: string, now: Date = new Date()): string {
  if (!iso) return ''
  const when = new Date(iso)
  if (Number.isNaN(when.getTime())) return ''
  // English in India writes dates day-first; Marathi defaults to Devanagari digits.
  const tag = locale === 'en' ? 'en-IN' : locale
  const latn = { numberingSystem: 'latn' } as const

  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((startOfDay(now) - startOfDay(when)) / 86_400_000)

  if (days <= 0) {
    return new Intl.DateTimeFormat(tag, { hour: 'numeric', minute: '2-digit', hour12: true, ...latn })
      .format(when)
      .replace(/\s?(AM|PM|am|pm)$/, (m) => m.toLowerCase())
  }
  if (days === 1) {
    const word = new Intl.RelativeTimeFormat(tag, { numeric: 'auto', ...latn }).format(-1, 'day')
    return word.charAt(0).toLocaleUpperCase(tag) + word.slice(1)
  }
  if (days < 7) return new Intl.DateTimeFormat(tag, { weekday: 'short' }).format(when)
  return new Intl.DateTimeFormat(tag, { day: '2-digit', month: '2-digit', year: '2-digit', ...latn }).format(when)
}

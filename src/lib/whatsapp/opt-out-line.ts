/**
 * Opt-out line nudge for the template builder.
 *
 * Meta asks businesses to give customers "a clear way to opt out" in
 * marketing messages; skipping it drags the phone number's quality rating
 * down. Our webhook already opts a customer out when they reply STOP, so
 * the suggested footer only has to mention that word. Pure, no I/O.
 */

/** A marketing template whose footer never mentions STOP. */
export function needsOptOutLine(category: string | null | undefined, footer: string | null | undefined): boolean {
  if ((category ?? '').toUpperCase() !== 'MARKETING') return false
  return !/\bstop\b/i.test(footer ?? '')
}

/**
 * Footer with the opt-out line added: the line alone when the footer is
 * empty, appended after " · " when both fit, otherwise the line replaces
 * the footer (the limit is Meta's 60 characters).
 */
export function withOptOutLine(footer: string | null | undefined, line: string, maxLength: number): string {
  const current = (footer ?? '').trim()
  if (!current) return line.slice(0, maxLength)
  const joined = `${current} · ${line}`
  return joined.length <= maxLength ? joined : line.slice(0, maxLength)
}

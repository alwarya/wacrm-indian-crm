/**
 * Holding reply sent to the customer when the AI hands a chat to a human,
 * so the customer is never left with silence.
 */

/** At most one holding reply per chat in this window. */
export const HOLDING_REPLY_WINDOW_MS = 30 * 60 * 1000

export const HOLDING_REPLY_MAX = 500

export const DEFAULT_HOLDING_REPLIES = {
  English: 'Thanks for your message! Someone from our team will reply shortly.',
  Hindi: 'आपके संदेश के लिए धन्यवाद! हमारी टीम से कोई जल्द ही आपको जवाब देगा।',
  Hinglish: 'Aapke message ke liye shukriya! Hamari team se koi jald hi aapko reply karega.',
} as const

export type HoldingLanguage = keyof typeof DEFAULT_HOLDING_REPLIES

/** Language of the customer: the contact's saved language, else a script check on the last message. */
export function holdingLanguage(
  contactLanguage: string | null | undefined,
  latestText: string | null | undefined,
): HoldingLanguage {
  if (contactLanguage === 'Hindi' || contactLanguage === 'Hinglish' || contactLanguage === 'English') {
    // A saved language is only a default: Devanagari text wins.
    if (latestText && /[ऀ-ॿ]/.test(latestText)) return 'Hindi'
    return contactLanguage
  }
  return latestText && /[ऀ-ॿ]/.test(latestText) ? 'Hindi' : 'English'
}

/** The account's own text when set, otherwise the default in the customer's language. */
export function pickHoldingReply(args: {
  custom: string | null | undefined
  contactLanguage?: string | null
  latestText?: string | null
}): string {
  const custom = args.custom?.trim()
  if (custom) return custom
  return DEFAULT_HOLDING_REPLIES[holdingLanguage(args.contactLanguage, args.latestText)]
}

/** True when a holding reply was already sent inside the throttle window. */
export function holdingReplyThrottled(lastSentAt: string | null | undefined, now = Date.now()): boolean {
  if (!lastSentAt) return false
  const t = new Date(lastSentAt).getTime()
  return Number.isFinite(t) && now - t < HOLDING_REPLY_WINDOW_MS
}

// Which language Kaka replies in. The shop owner picks one on the
// first message; after that, how they write wins: if they switch to
// Marathi, Kaka switches too. Short or unclear text ("ok", "1",
// "hi") never changes the language.

export type KakaLang = 'en' | 'hi' | 'hl' | 'mr'

export const KAKA_LANGS: readonly KakaLang[] = ['en', 'hi', 'hl', 'mr']

/** Native labels, as shown on the language list. */
export const KAKA_LANG_LABELS: Record<KakaLang, string> = {
  en: 'English',
  hi: 'हिंदी',
  hl: 'Hinglish',
  mr: 'मराठी',
}

const DEVANAGARI = /[\u0900-\u097F]/

const MARATHI_DEVANAGARI = [
  'आहे', 'आहेत', 'नाही', 'काय', 'मला', 'तुम्ही', 'आम्ही', 'करा', 'कसे', 'कशी', 'पाहिजे',
  'हवे', 'हवा', 'आहोत', 'माझे', 'माझा', 'माझी', 'तुमचे', 'किती', 'सांगा', 'कधी', 'आणि', 'होय',
]
const HINDI_DEVANAGARI = [
  'है', 'हैं', 'नहीं', 'क्या', 'मुझे', 'आप', 'हम', 'करें', 'कैसे', 'चाहिए', 'मेरा', 'मेरी',
  'आपका', 'कितना', 'बताइए', 'बताओ', 'कब', 'और', 'हाँ', 'हां', 'था', 'थी',
]
const HINGLISH_LATIN = [
  'hai', 'hain', 'kya', 'nahi', 'nahin', 'mujhe', 'aap', 'aapka', 'kitna', 'kitne', 'karo', 'karna',
  'bhai', 'bhaiya', 'haan', 'han', 'theek', 'thik', 'chahiye', 'kaise', 'kaisa', 'mera', 'meri',
  'hum', 'batao', 'bataiye', 'kab', 'accha', 'acha', 'paisa', 'paise', 'wala', 'kuch', 'sab', 'aur',
  'hoon', 'hun', 'chalata', 'chalati', 'chalate', 'karta', 'karti', 'karte', 'mein', 'ka', 'ki', 'ke', 'ko',
  'se', 'toh', 'ji', 'lagega', 'lagegi', 'hoga', 'hogi', 'milega', 'milegi', 'sakta', 'sakti', 'sakte',
  'dukaan', 'dukan', 'naam', 'wali', 'abhi', 'bhi', 'yeh', 'woh', 'kyun', 'kaun', 'apna', 'apni', 'hamara',
  'humara', 'aaj', 'kal', 'dikhao', 'chahta', 'chahti', 'tha', 'thi', 'lekin', 'par',
]

/** A Latin sentence counts as English only if it has some plain English words. */
const ENGLISH_LATIN = [
  'the', 'is', 'are', 'i', 'my', 'you', 'your', 'what', 'how', 'can', 'do', 'does', 'have', 'want', 'need',
  'please', 'a', 'an', 'of', 'for', 'in', 'it', 'we', 'our', 'run', 'shop', 'store', 'with', 'and', 'this',
]
const MARATHI_LATIN = [
  'aahe', 'ahe', 'aahet', 'kay', 'mala', 'tumhi', 'pahije', 'kiti', 'sanga', 'kasa', 'kashi',
  'majha', 'maza', 'tumcha', 'ani', 'nahiye', 'hoy', 'karaycha', 'havay',
]

function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{M}]+/u)
    .filter(Boolean)
}

function score(ws: string[], markers: readonly string[]): number {
  const set = new Set(markers)
  return ws.reduce((n, w) => n + (set.has(w) ? 1 : 0), 0)
}

/**
 * Best guess of the language a message is written in, or null when the
 * text is too short or unclear to tell (keep the current language then).
 */
export function detectLanguage(text: string): KakaLang | null {
  const t = text.trim()
  if (!t) return null
  const ws = words(t)
  if (DEVANAGARI.test(t)) {
    const mr = score(ws, MARATHI_DEVANAGARI)
    const hi = score(ws, HINDI_DEVANAGARI)
    if (mr > hi) return 'mr'
    if (hi > mr) return 'hi'
    // Devanagari with no markers: Hindi is the more common case.
    return ws.length >= 2 ? 'hi' : null
  }
  const mr = score(ws, MARATHI_LATIN)
  const hl = score(ws, HINGLISH_LATIN)
  if (mr > 0 && mr >= hl) return 'mr'
  if (hl > 0) return 'hl'
  // Plain Latin text: English only when it is a real English sentence
  // ("gym chalata hoon" is not, even with no Hinglish marker).
  return ws.length >= 3 && score(ws, ENGLISH_LATIN) > 0 ? 'en' : null
}

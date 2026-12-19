// Guardrails for Kaka: commands the owner can type at any time
// (stop, start, menu, back, human, language), topics Kaka must not
// advise on, and a check on every AI-written answer so it can never
// state a price, discount or promise that is not in knowledge.ts.

import { OPT_IN_REGEX, OPT_OUT_REGEX } from '@/lib/whatsapp/opt-status'
import { allowedRupeeAmounts, KAKA_KNOWLEDGE, type KakaKnowledge } from './knowledge'

function norm(text: string): string {
  return text.trim().toLowerCase().replace(/[.!?।,]+$/u, '').replace(/\s+/g, ' ')
}

function wordCount(text: string): number {
  return norm(text).split(' ').filter(Boolean).length
}

// Stop words in the four languages. Only a short message counts, so a
// question like "how does stop work for broadcasts?" is not an opt-out.
const STOP_EXTRA = /^(band\s*kar(o|do|iye)?|bas\s*karo|mat\s*bhejo|message\s*mat\s*bhejo|nako|पाठवू\s*नका|बंद\s*कर(ो|ा|ें|िए)?|बंद|मत\s*भेजो|नको)$/u
const START_EXTRA = /^(shuru|chalu\s*karo|फिर\s*से\s*शुरू|शुरू|सुरू\s*करा|सुरू)$/u

export function isStopCommand(text: string): boolean {
  const t = norm(text)
  if (!t || wordCount(t) > 4) return false
  return OPT_OUT_REGEX.test(t) || STOP_EXTRA.test(t)
}

export function isStartCommand(text: string): boolean {
  const t = norm(text)
  if (!t || wordCount(t) > 3) return false
  return OPT_IN_REGEX.test(t) || START_EXTRA.test(t)
}

const HUMAN = /\b(human|agent|person|real person|staff|team se baat|insaan|insan|manushya|call me|mujhe call|phone karo|baat karni|baat karna|talk to (someone|human|team))\b|इंसान|व्यक्ति|व्यक्ती|बात\s*करनी|बात\s*करना|माणूस|फोन\s*करा|कॉल\s*करा/u
export function wantsHuman(text: string): boolean {
  const t = norm(text)
  return wordCount(t) <= 8 && HUMAN.test(t)
}

const MENU = /^(menu|main menu|home|start over|0|मेनू|मुख्य मेनू|शुरू से)$/u
export function isMenuCommand(text: string): boolean {
  return MENU.test(norm(text))
}

// "lets start new chat": wipe everything and start over (not the same as "menu").
const NEW_CHAT = /\b(new chat|naya chat|nayi chat|naya conversation|start (a )?new( chat| conversation)?|start (again|fresh)|restart|reset( chat)?|phir se shuru|fir se shuru|firse shuru|dobara shuru)\b|नया चैट|नई चैट|फिर से शुरू|दोबारा शुरू|पुन्हा सुरू|नवीन चॅट/u
export function isNewChatCommand(text: string): boolean {
  const t = norm(text)
  return wordCount(t) <= 8 && NEW_CHAT.test(t)
}

const BACK = /^(back|go back|peeche|piche|wapas|vapas|पीछे|वापस|मागे)$/u
export function isBackCommand(text: string): boolean {
  return BACK.test(norm(text))
}

const LANGUAGE = /^(language|lang|bhasha|भाषा|change language)$/u
export function isLanguageCommand(text: string): boolean {
  return LANGUAGE.test(norm(text))
}

// Legal and tax advice is out of scope. GST *invoices* are a feature, so
// only filing / returns / advice wording counts.
const SENSITIVE =
  /\b(gst (return|filing|file|registration advice)|itr|income ?tax|tax (advice|return|saving|save|bachana)|legal|lawyer|vakil|court|police|notice aaya|loan|investment advice)\b|वकील|कोर्ट|कानूनी|इनकम\s*टैक्स|आयकर|टैक्स\s*(बचाना|रिटर्न)|जीएसटी\s*(रिटर्न|फाइलिंग)/u
export function isSensitiveTopic(text: string): boolean {
  return SENSITIVE.test(norm(text))
}

export interface ReplyCheck {
  ok: boolean
  reasons: string[]
}

const RUPEE_AMOUNT =
  /(?:₹|\brs\.?|\binr|रु\.?)\s*([\d][\d,]*(?:\.\d+)?)|([\d][\d,]*(?:\.\d+)?)\s*(?:rupees?|rupaye|rupay|रुपये|रुपए|रुपया)/giu
const DISCOUNT = /(\d+\s*%\s*(off|discount|chhoot|chhut|सूट|छूट))|(flat\s+\d+)|(coupon|promo\s*code|कूपन)/iu
const OVERPROMISE =
  /(never (be )?(banned|blocked)|100\s*%\s*(safe|guarantee)|guarantee(d)?|kabhi ban nahi|कभी\s*बैन\s*नहीं|गारंटी|हमेशा\s*सुरक्षित)/iu

/**
 * Check an AI-written answer before it is sent. Any rupee amount that is
 * not in knowledge.ts, any discount or coupon talk while no offer is
 * configured, or a "never banned" style promise fails the check; the
 * caller then sends the safe "I'll confirm" answer instead.
 */
/** "GST included", "inclusive of GST", "GST सहित"... FolloUp prices never include GST. */
const GST_INCLUDED = /\b(incl(?:\.|uding|udes|usive of)?|with)\s+(?:all\s+)?GST\b|\bGST\s+(?:is\s+)?(?:included|inclusive|incl\.?)\b|GST\s*(?:सहित|समेत|शामिल|के साथ|धरून|सह)|GST\s+ke\s+saath/i

/** "+ GST", "plus GST", "GST extra", "GST alag"... wrong while FolloUp charges no GST. */
const GST_ADDED = /\+\s*GST\b|\bplus\s+GST\b|\bGST\s+(?:is\s+)?(?:extra|additional|separate)\b|GST\s+(?:alag|अलग|वेगळा)/i

export function checkReply(text: string, k: KakaKnowledge = KAKA_KNOWLEDGE): ReplyCheck {
  const reasons: string[] = []
  const allowed = allowedRupeeAmounts(k)
  for (const m of text.matchAll(RUPEE_AMOUNT)) {
    const raw = (m[1] ?? m[2] ?? '').replace(/,/g, '')
    const n = Number(raw)
    if (!Number.isFinite(n) || !allowed.has(n)) reasons.push(`unknown amount ${m[0].trim()}`)
  }
  if (k.offers.length === 0 && DISCOUNT.test(text)) reasons.push('discount or coupon mentioned')
  if (OVERPROMISE.test(text)) reasons.push('over-promise')
  if (!k.pricing.includesGst && GST_INCLUDED.test(text)) reasons.push('says GST is included')
  if (!k.pricing.gstChargedNow && GST_ADDED.test(text)) reasons.push('adds GST while none is charged')
  return { ok: reasons.length === 0, reasons }
}

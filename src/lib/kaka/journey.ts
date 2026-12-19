// ============================================================
// Kaka's click-first WhatsApp journey: a pure state machine.
//
// `nextTurn(state, input, deps)` takes the saved conversation state and
// one inbound event (a button / list tap, or typed text) and returns
// the messages to send, the new state to save, and side effects for the
// caller (save a lead, flag the chat for a person, opt out). It never
// talks to WhatsApp or the database itself, so every path is testable
// without sending a real message.
//
// Journey:
//   new → welcome + language list → (warm ack) business type list → main menu
//   main menu: [See a demo] [See the price]   (never more than 2 buttons; "human" typed anywhere reaches a person)
//   demo → customer bubble, Kaka bubble (matched to the shop type), benefit → [See the price] [Start free]
//   price → one recommendation → [Start free] [See all plans]
//   all plans → full comparison + referral → [Start free] [Book a call]
//   ask → topic list (10 rows) or typed question → answer → [Start free] [Ask a question]
//   start free / book a call → name → (shop type) → city → say it back + consent
//     → (call: time of day) → done
// Typed "menu", "back", "human", "language", "new chat", STOP and START work anywhere.
// A question typed while Kaka waits for a name, city, yes/no or call time
// is answered, and then the same thing is asked again in new words.
// Tapping the same button twice, or asking the price after the signup
// link, gets a short pointer instead of the same message again.
// Saying Hi again mid-way re-welcomes and picks up the open question.
// ============================================================

import {
  AFTER_ANSWER,
  ALREADY_DONE,
  ALREADY_DONE_CALL,
  NEW_CHAT,
  REASK_CONSENT,
  REASK_NAME,
  REASK_SLOT,
  SAME_TAP,
  SLOT_PICK_LABEL,
  UNSURE_INLINE,
  gstAnswer,
  priceAfterSignup,
  reaskCity,
  ASK_BUSINESS,
  ASK_CALL_SLOT,
  ASK_CONSENT,
  ASK_NAME,
  BIZ_IDS,
  BIZ_LABELS,
  ASK_NAME_CALL,
  BUTTONS,
  CITY_INVALID,
  CONSENT_UNCLEAR,
  FAQ_IDS,
  FAQ_LABELS,
  FAQ_PROMPT,
  FOOTER,
  HUMAN_HOLDING,
  LANG_ACK,
  LANG_HELP,
  LANG_PICK_LABEL,
  LANG_SET,
  NAME_INVALID,
  OFFER_NEXT,
  RESTARTED,
  RESUME_BUSINESS,
  RESUME_LANG,
  REWELCOME,
  SENSITIVE,
  STALE_BUTTON,
  STOPPED,
  TAP_PLEASE,
  TIMEOUT_RESUME,
  TOO_MANY,
  UNSURE,
  askBusinessByName,
  askCity,
  demoMessages,
  faqAnswer,
  handoffMessage,
  leadDoneCall,
  leadDoneOnboarding,
  leadNoConsent,
  mainMenu,
  offerMessage,
  reflectBack,
  shortPricing,
  welcome,
  type BizId,
  type FaqId,
} from './copy'
import {
  isBackCommand,
  isNewChatCommand,
  isLanguageCommand,
  isMenuCommand,
  isSensitiveTopic,
  isStartCommand,
  isStopCommand,
  wantsHuman,
} from './guardrails'
import { KAKA_KNOWLEDGE, type KakaKnowledge } from './knowledge'
import { detectLanguage, KAKA_LANG_LABELS, KAKA_LANGS, type KakaLang } from './language'

// ---------- types ----------

export type KakaStep =
  | 'new'
  | 'lang'
  | 'business'
  | 'menu'
  | 'demo'
  | 'offer'
  | 'plans'
  | 'faq'
  | 'answered'
  | 'ask_name'
  | 'ask_city'
  | 'ask_consent'
  | 'ask_call_slot'
  | 'lead_done'
  | 'resume'

export type LeadIntent = 'onboarding' | 'call'
export type CallSlot = 'morning' | 'afternoon' | 'evening'

export interface KakaLead {
  intent: LeadIntent | null
  name: string | null
  city: string | null
  consent: boolean | null
  callSlot: CallSlot | null
}

export interface KakaState {
  v: 1
  step: KakaStep
  /** Where to go back to; most recent last. */
  history: KakaStep[]
  /** Step to resume after a timeout prompt. */
  resumeStep: KakaStep | null
  lang: KakaLang | null
  business: BizId | null
  /** What the owner typed when their shop type was not on the list. */
  businessText: string | null
  lead: KakaLead
  /** bot: Kaka answers. human: a person has the chat. stopped: owner typed STOP. */
  mode: 'bot' | 'human' | 'stopped'
  lastHoldingAt: string | null
  updatedAt: string | null
  day: string | null
  turnsToday: number
}

export type KakaInput =
  | { kind: 'tap'; id: string }
  | { kind: 'text'; text: string }

export interface OutButton {
  id: string
  title: string
}

export type OutMessage =
  | { kind: 'text'; body: string }
  | { kind: 'buttons'; body: string; buttons: OutButton[]; footer?: string }
  | {
      kind: 'list'
      body: string
      buttonLabel: string
      rows: Array<{ id: string; title: string; description?: string }>
      footer?: string
    }

export type KakaEffect =
  | { type: 'lead'; lead: KakaLead; business: BizId | null; businessText: string | null; lang: KakaLang }
  | { type: 'handoff'; reason: 'asked_for_person' | 'call_requested' | 'too_many_turns' | 'unsure' }
  | { type: 'opt_out' }
  | { type: 'opt_in' }

export interface TurnResult {
  messages: OutMessage[]
  state: KakaState
  effects: KakaEffect[]
}

export interface KakaDeps {
  now: Date
  /** The owner's 10-digit Indian mobile, if their WhatsApp number is one. Prefills signup. */
  phone10?: string | null
  /**
   * Answer a typed question with the AI, or null when there is no AI or
   * it could not answer safely. The caller runs the reply guard.
   */
  askAi?: (question: string, lang: KakaLang) => Promise<string | null>
  knowledge?: KakaKnowledge
}

// ---------- constants ----------

/** Button ids carry a version so taps on buttons from an older journey are spotted. */
export const ID_PREFIX = 'k1'
/** After this long without a message, Kaka asks whether to continue. */
export const SESSION_TIMEOUT_MS = 24 * 60 * 60 * 1000
/** While a person has the chat, at most one "your message is with the team" reply per window. */
export const HOLDING_WINDOW_MS = 30 * 60 * 1000
/** Messages from one owner in a day before Kaka hands over to a person (stops loops). */
export const MAX_TURNS_PER_DAY = 80

export function initialState(): KakaState {
  return {
    v: 1,
    step: 'new',
    history: [],
    resumeStep: null,
    lang: null,
    business: null,
    businessText: null,
    lead: { intent: null, name: null, city: null, consent: null, callSlot: null },
    mode: 'bot',
    lastHoldingAt: null,
    updatedAt: null,
    day: null,
    turnsToday: 0,
  }
}

const id = (...parts: string[]) => [ID_PREFIX, ...parts].join(':')

// ---------- text matching helpers ----------

function norm(text: string): string {
  return text.trim().toLowerCase().replace(/[.!?।]+$/u, '')
}

function matchAny(text: string, patterns: RegExp[]): boolean {
  const t = norm(text)
  return patterns.some((p) => p.test(t))
}

const GREETING = /^(hi+|hello|hey|namaste|namaskar|नमस्ते|नमस्कार|ram ram|राम राम|jai shree krishna|good (morning|evening|afternoon))\b/u

const LANG_WORDS: Record<KakaLang, RegExp[]> = {
  en: [/^(1|english|eng|अंग्रेज़ी|अंग्रेजी|इंग्रजी)$/u],
  hi: [/^(2|hindi|हिंदी|हिन्दी)$/u],
  hl: [/^(3|hinglish|हिंग्लिश)$/u],
  mr: [/^(4|marathi|मराठी)$/u],
}

const BIZ_WORDS: Record<BizId, RegExp> = {
  kirana: /kirana|grocery|general store|provision|किराना|किराणा|ration|राशन/u,
  clothes: /cloth|kapd|kapad|boutique|saree|sari|garment|fashion|lehenga|कपड|कपडे|बुटीक|साड़ी|साडी/u,
  mobile: /mobile|phone|electronic|मोबाइल|मोबाईल|इलेक्ट्रॉनिक/u,
  medical: /medical|pharma|chemist|dawa|dawai|medicine|मेडिकल|दवा|औषध|फार्म/u,
  hardware: /hardware|paint|sanitary|plywood|हार्डवेयर|हार्डवेअर|पेंट/u,
  salon: /salon|saloon|parlou?r|beauty|spa|सैलून|सलून|पार्लर/u,
  clinic: /clinic|doctor|dentist|hospital|physio|क्लिनिक|डॉक्टर|दवाखाना/u,
  food: /restaurant|hotel|dhaba|cafe|sweet|mithai|bakery|catering|food|रेस्टोरेंट|हॉटेल|मिठाई|बेकरी|ढाबा/u,
  wholesale: /wholesale|distribut|dealer|stockist|होलसेल|डिस्ट्रीब्यूटर|वितरक|डीलर/u,
  other: /^(10|other|something else|kuch aur|कुछ और|दुसरं काही|इतर)$/u,
}

const MENU_CHOICE = {
  demo: [/^1$/, /demo|डेमो|dikhao|दिखाओ|दाखवा|example|sample/u],
  pricing: [/^2$/, /price|pricing|plan|kitna|kitne|cost|charges?|fees?|rate|daam|कीमत|किंमत|दाम|प्लान|प्लॅन|कितना|किती|₹/u],
  human: [/^3$/],
}

const OFFER_CHOICE = {
  onboarding: [/^1$/, /start|shuru|signup|sign up|onboard|register|join|शुरू|सुरू|setup|सेटअप/u],
  call: [/^2$/, /\bcall\b|phone|कॉल|फ़ोन|फोन/u],
  ask: [/^3$/, /question|sawaal|sawal|doubt|सवाल|प्रश्न/u],
}

const YES = /^(yes|y|ok|okay|haan|han|ha|haa|ji|ji haan|theek|thik|sure|chalega|chalel|ho|hoy|हाँ|हां|जी|ठीक|हो|होय|चालेल|चलेगा)\b/u
const NO = /^(no|n|nahi|nahin|nako|mat|not now|नहीं|नही|नको|नाही)\b/u

const SLOT_WORDS: Record<CallSlot, RegExp> = {
  morning: /morning|subah|सुबह|सकाळ/u,
  afternoon: /afternoon|dopahar|dupar|दोपहर|दुपार/u,
  evening: /evening|shaam|sham|शाम|संध्याकाळ/u,
}

const FAQ_WORDS: Array<[Exclude<FaqId, 'human'>, RegExp]> = [
  ['referral', /refer|referral|commission|रेफ़रल|रेफरल|कमीशन/u],
  ['pricing', /price|pricing|plan|\bgst\b|kitna|kitne|cost|charge|fees?|rate|daam|paisa lagega|कीमत|किंमत|दाम|प्लान|प्लॅन|कितना|किती|₹|discount|offer|coupon|छूट|ऑफ़र|ऑफर/u],
  ['safety', /\bban\b|block|banned|safe|official|risk|बैन|बॅन|ब्लॉक|सुरक्षित|अधिकृत/u],
  ['payments', /payment|udhaar|udhar|baaki|baki|due|upi|reminder|पेमेंट|उधार|बाकी|रिमाइंडर/u],
  ['followups', /follow|yaad|remind me|फॉलो|याद/u],
  ['catalogue', /catalog|catalogue|product|item|list|rate list|प्रोडक्ट|प्रॉडक्ट|कैटलॉग|यादी|लिस्ट/u],
  ['broadcast', /broadcast|bulk|promotion|sabko message|template|ब्रॉडकास्ट|टेम्पलेट/u],
  ['onboarding', /setup|set up|onboard|how to start|kaise shuru|शुरू कैसे|सेटअप|सुरू कसं/u],
  ['about', /what is folloup|folloup kya|kya karta|what does|kaam kya|क्या करता|काय करतं|what can you do/u],
]

function looksLikeQuestion(text: string): boolean {
  const t = norm(text)
  if (t.includes('?')) return true
  const ws = t.split(/\s+/).filter(Boolean)
  if (ws.length >= 3) return true
  return /^(kya|kaise|kitna|kab|kyun|what|how|why|when|can|does|is|क्या|कैसे|कितना|काय|कसं|किती)\b/u.test(t)
}

function cleanName(text: string): string | null {
  const t = text.trim().replace(/\s+/g, ' ')
  if (t.length < 2 || t.length > 60) return null
  if (/https?:|www\.|@|\d{3,}/i.test(t)) return null
  if (!/\p{L}/u.test(t)) return null
  // A whole sentence is not a name.
  if (t.split(' ').length > 5) return null
  return t
}

/**
 * The shop type in the owner's own words, without the sentence around it:
 * "gym chalata hoon" → "gym", "I run a small bakery" → "small bakery".
 */
function shopWords(text: string): string {
  let t = text.trim().replace(/\s+/g, ' ').replace(/[.!।]+$/u, '')
  t = t.replace(/^(i (run|have|own) (a|an)?|we (run|have) (a|an)?|my|mera|meri|mere|hamara|hamari|apna|apni)\s+/iu, '')
  t = t.replace(/\s+(chalata|chalati|chalate|chalta|chalti|karta|karti|karte)(\s+(hoon|hun|hu|hai|hain|hu ji|hoon ji))?$/iu, '')
  t = t.replace(/\s+(ki|ka|ke)\s+(dukaan|dukan|shop)(\s+(hai|hain))?$/iu, '')
  t = t.replace(/\s+(hai|hain|hoon|hun|hu|ji)$/iu, '')
  return (t || text.trim()).slice(0, 40)
}

// ---------- message builders ----------

function bizLabel(state: KakaState, lang: KakaLang): string | null {
  if (state.business && state.business !== 'other') return BIZ_LABELS[state.business][lang]
  if (state.businessText) return state.businessText
  return null
}

/**
 * The plain signup link. It never carries the owner's phone number: a
 * link in a chat can be forwarded or screenshotted. (Matching the signup
 * to this lead would need a short code, which signup doesn't support yet.)
 */
function signupUrl(k: KakaKnowledge): string {
  return k.persona.signupUrl
}

function langList(lang: KakaLang, body: string): OutMessage {
  return {
    kind: 'list',
    body,
    buttonLabel: LANG_PICK_LABEL[lang],
    rows: KAKA_LANGS.map((l) => ({ id: id('lang', l), title: KAKA_LANG_LABELS[l] })),
  }
}

function businessList(lang: KakaLang, body: string = ASK_BUSINESS[lang]): OutMessage {
  return {
    kind: 'list',
    body,
    buttonLabel: BUTTONS.shopType[lang],
    rows: BIZ_IDS.map((b) => ({ id: id('biz', b), title: BIZ_LABELS[b][lang] })),
  }
}

function menuButtons(state: KakaState, lang: KakaLang, intro?: string): OutMessage {
  const body = mainMenu(bizLabel(state, lang))[lang]
  return {
    kind: 'buttons',
    body: intro ? `${intro}\n${body}` : body,
    buttons: [
      { id: id('go', 'demo'), title: BUTTONS.demo[lang] },
      { id: id('go', 'offer'), title: BUTTONS.pricing[lang] },
    ],
  }
}

/** Two short bubbles and one benefit line, matched to the shop type. */
function demoBubbles(state: KakaState, lang: KakaLang): OutMessage[] {
  const d = demoMessages(state.business, state.businessText)
  return [
    { kind: 'text', body: d.customer[lang] },
    { kind: 'text', body: d.reply[lang] },
    {
      kind: 'buttons',
      body: d.benefit[lang],
      buttons: [
        { id: id('go', 'offer'), title: BUTTONS.pricing[lang] },
        { id: id('go', 'onb'), title: BUTTONS.startFree[lang] },
      ],
    },
  ]
}

/** Price: one recommendation first; the full comparison only on "See all plans". */
function pricingButtons(k: KakaKnowledge, lang: KakaLang): OutMessage {
  return {
    kind: 'buttons',
    body: shortPricing(k, lang),
    buttons: [
      { id: id('go', 'onb'), title: BUTTONS.startFree[lang] },
      { id: id('go', 'plans'), title: BUTTONS.allPlans[lang] },
    ],
  }
}

function allPlansMessages(k: KakaKnowledge, lang: KakaLang): OutMessage[] {
  return [
    { kind: 'text', body: offerMessage(k, lang) },
    {
      kind: 'buttons',
      body: OFFER_NEXT[lang],
      buttons: [
        { id: id('go', 'onb'), title: BUTTONS.startFree[lang] },
        { id: id('go', 'call'), title: BUTTONS.bookCall[lang] },
      ],
    },
  ]
}

function afterAnswerButtons(lang: KakaLang): OutMessage {
  return {
    kind: 'buttons',
    body: AFTER_ANSWER[lang],
    buttons: [
      { id: id('go', 'onb'), title: BUTTONS.startFree[lang] },
      { id: id('go', 'ask'), title: BUTTONS.ask[lang] },
    ],
  }
}

/** The topic list is "first help", so it is the one list that shows the menu / person hint. */
function faqList(lang: KakaLang): OutMessage {
  return {
    kind: 'list',
    body: FAQ_PROMPT[lang],
    buttonLabel: BUTTONS.topics[lang],
    rows: FAQ_IDS.map((f) => ({ id: id('faq', f), title: FAQ_LABELS[f][lang] })),
    footer: FOOTER[lang],
  }
}

function consentButtons(lang: KakaLang, body = ASK_CONSENT[lang]): OutMessage {
  return {
    kind: 'buttons',
    body,
    buttons: [
      { id: id('consent', 'yes'), title: BUTTONS.consentYes[lang] },
      { id: id('consent', 'no'), title: BUTTONS.consentNo[lang] },
    ],
  }
}

/** Three times of day: a list, so no message ever carries more than 2 buttons. */
function slotButtons(lang: KakaLang, body = ASK_CALL_SLOT[lang]): OutMessage {
  return {
    kind: 'list',
    body,
    buttonLabel: SLOT_PICK_LABEL[lang],
    rows: (['morning', 'afternoon', 'evening'] as const).map((sl) => ({ id: id('slot', sl), title: BUTTONS[sl][lang] })),
  }
}

function unsureButtons(lang: KakaLang): OutMessage {
  return {
    kind: 'buttons',
    body: UNSURE[lang],
    buttons: [{ id: id('nav', 'human'), title: BUTTONS.human[lang] }],
  }
}

function humanOnly(lang: KakaLang, body: string): OutMessage {
  return {
    kind: 'buttons',
    body,
    buttons: [{ id: id('nav', 'human'), title: BUTTONS.human[lang] }],
  }
}

/** The owner seems stuck: say so kindly, with the one-time menu / person hint, then repeat the step. */
function stuck(ctx: Ctx, step: KakaStep): void {
  ctx.out.push({ kind: 'text', body: TAP_PLEASE[ctx.lang] })
  prompt(ctx, step)
}

// ---------- the engine ----------

interface Ctx {
  s: KakaState
  lang: KakaLang
  k: KakaKnowledge
  deps: KakaDeps
  out: OutMessage[]
  effects: KakaEffect[]
}

function go(ctx: Ctx, step: KakaStep, opts: { remember?: boolean } = {}): void {
  const { s } = ctx
  if (opts.remember !== false && s.step !== step && s.step !== 'new' && s.step !== 'resume') {
    s.history = [...s.history, s.step].slice(-10)
  }
  s.step = step
}

/** Send what the given step shows, without changing the history. */
function prompt(ctx: Ctx, step: KakaStep): void {
  const { s, lang, k, out } = ctx
  switch (step) {
    case 'new':
    case 'lang':
      out.push(langList(lang, welcome(k)[lang]))
      return
    case 'business':
      out.push(businessList(lang))
      return
    case 'menu':
    case 'resume':
      out.push(menuButtons(s, lang))
      return
    case 'demo':
      out.push(...demoBubbles(s, lang))
      return
    case 'offer':
      out.push(pricingButtons(k, lang))
      return
    case 'plans':
      out.push(...allPlansMessages(k, lang))
      return
    case 'faq':
      out.push(faqList(lang))
      return
    case 'answered':
      out.push(afterAnswerButtons(lang))
      return
    case 'ask_name':
      out.push({ kind: 'text', body: (s.lead.intent === 'call' ? ASK_NAME_CALL : ASK_NAME)[lang] })
      return
    case 'ask_city':
      out.push({ kind: 'text', body: askCity(s.lead.name ?? '')[lang] })
      return
    case 'ask_consent':
      out.push(consentButtons(lang))
      return
    case 'ask_call_slot':
      out.push(slotButtons(lang))
      return
    case 'lead_done':
      // The link was already sent: point to it, never send it again.
      out.push({ kind: 'text', body: (s.lead.intent === 'call' && s.lead.consent ? ALREADY_DONE_CALL : ALREADY_DONE)[lang] })
      return
  }
}

function toStep(ctx: Ctx, step: KakaStep): void {
  go(ctx, step)
  prompt(ctx, step)
}

function toMenu(ctx: Ctx): void {
  ctx.s.history = []
  ctx.s.step = 'menu'
  prompt(ctx, 'menu')
}

function handoff(ctx: Ctx, reason: Extract<KakaEffect, { type: 'handoff' }>['reason']): void {
  ctx.s.mode = 'human'
  // The next message ("ok", "how long?") always gets one holding reply.
  ctx.s.lastHoldingAt = null
  ctx.effects.push({ type: 'handoff', reason })
  ctx.out.push({ kind: 'text', body: handoffMessage(ctx.k)[ctx.lang] })
}

function startLead(ctx: Ctx, intent: LeadIntent): void {
  ctx.s.lead = { ...ctx.s.lead, intent, consent: null, callSlot: null }
  nextLeadStep(ctx)
}

/** Ask the next missing lead detail, one question at a time. */
function nextLeadStep(ctx: Ctx): void {
  const { s } = ctx
  if (!s.lead.name) return toStep(ctx, 'ask_name')
  if (!s.business && !s.businessText) {
    go(ctx, 'business')
    ctx.out.push(businessList(ctx.lang, askBusinessByName(s.lead.name)[ctx.lang]))
    return
  }
  if (!s.lead.city) return toStep(ctx, 'ask_city')
  if (s.lead.consent == null) {
    // Say back what we heard before asking for consent.
    go(ctx, 'ask_consent')
    const heard = reflectBack(s.lead.name, s.lead.city, s.business, s.businessText)[ctx.lang]
    ctx.out.push(consentButtons(ctx.lang, `${heard}\n\n${ASK_CONSENT[ctx.lang]}`))
    return
  }
  if (s.lead.intent === 'call' && s.lead.consent && !s.lead.callSlot) return toStep(ctx, 'ask_call_slot')
  finishLead(ctx)
}

function finishLead(ctx: Ctx): void {
  const { s, lang, k } = ctx
  ctx.effects.push({ type: 'lead', lead: { ...s.lead }, business: s.business, businessText: s.businessText, lang })
  const name = s.lead.name ?? ''
  const url = signupUrl(k)
  if (!s.lead.consent) {
    ctx.out.push({ kind: 'text', body: leadNoConsent(s.lead.intent ?? 'onboarding', url)[lang] })
  } else if (s.lead.intent === 'call') {
    const slot = s.lead.callSlot ? BUTTONS[s.lead.callSlot][lang] : ''
    ctx.effects.push({ type: 'handoff', reason: 'call_requested' })
    ctx.out.push({ kind: 'text', body: leadDoneCall(name, slot)[lang] })
  } else {
    ctx.out.push({ kind: 'text', body: leadDoneOnboarding(name, url)[lang] })
  }
  go(ctx, 'lead_done')
  s.history = []
}

async function answerQuestion(ctx: Ctx, text: string): Promise<void> {
  const { lang, deps } = ctx
  if (isSensitiveTopic(text)) {
    ctx.out.push(humanOnly(lang, SENSITIVE[lang]))
    go(ctx, 'answered')
    return
  }
  const t = norm(text)
  const topic = FAQ_WORDS.find(([, re]) => re.test(t))?.[0]
  if (topic) {
    showFaq(ctx, topic)
    return
  }
  const ai = deps.askAi ? await deps.askAi(text, lang) : null
  if (ai) {
    ctx.out.push({ kind: 'text', body: ai })
    go(ctx, 'answered')
    ctx.out.push(afterAnswerButtons(lang))
    return
  }
  ctx.out.push(unsureButtons(lang))
  go(ctx, 'answered')
}

function showFaq(ctx: Ctx, topic: Exclude<FaqId, 'human'>): void {
  const { lang, k } = ctx
  // A price question gets the short recommendation, not the full wall of plans.
  if (topic === 'pricing') {
    // After the signup link: one line and no buttons, not the whole offer again.
    if (ctx.s.step === 'lead_done') {
      ctx.out.push({ kind: 'text', body: priceAfterSignup(k, ctx.s.lead.intent !== 'call')[lang] })
      return
    }
    if (ctx.s.step === 'offer') {
      ctx.out.push({ kind: 'text', body: SAME_TAP[lang] })
      return
    }
    return toStep(ctx, 'offer')
  }
  ctx.out.push({ kind: 'text', body: faqAnswer(topic, k, lang) })
  go(ctx, 'answered')
  ctx.out.push(afterAnswerButtons(lang))
}

const QUESTION_WORD =
  /\b(kya|kaise|kitna|kitni|kitne|kab|kyun|kyon|kaun|lagega|lagegi|hoga|hogi|milega|milegi|sakta|sakte|what|how|why|when|which|does|do you|is it|can i|will it)\b|क्या|कैसे|कितना|कितनी|कब|क्यों|लगेगा|होगा|मिलेगा|काय|कसं|किती|केव्हा|का\s*$/u

/**
 * While Kaka waits for a name, city, yes/no or call time, is this a
 * question rather than the answer? "GST lagega kya?" is never a city.
 */
function isMidFlowQuestion(text: string): boolean {
  const t = norm(text)
  if (text.includes('?')) return true
  return t.split(/\s+/).length >= 2 && QUESTION_WORD.test(t)
}

/** The answer to a question asked mid-way, as one text, without buttons or a step change. */
async function inlineAnswer(ctx: Ctx, text: string): Promise<string> {
  const { lang, k, deps } = ctx
  if (isSensitiveTopic(text)) return SENSITIVE[lang]
  const t = norm(text)
  if (/\bgst\b|जीएसटी/u.test(t)) return gstAnswer(k)[lang]
  const topic = FAQ_WORDS.find(([, re]) => re.test(t))?.[0]
  if (topic === 'pricing') return shortPricing(k, lang)
  if (topic) return faqAnswer(topic, k, lang)
  const ai = deps.askAi ? await deps.askAi(text, lang) : null
  return ai ?? UNSURE_INLINE[lang]
}

/** Answer first, then ask the same thing again (in new words, in the same bubble). */
async function answerThenReask(ctx: Ctx, text: string): Promise<void> {
  const { s, lang } = ctx
  const answer = await inlineAnswer(ctx, text)
  switch (s.step) {
    case 'ask_name':
      ctx.out.push({ kind: 'text', body: `${answer}\n\n${REASK_NAME[lang]}` })
      return
    case 'ask_city':
      ctx.out.push({ kind: 'text', body: `${answer}\n\n${reaskCity(s.lead.name ?? '')[lang]}` })
      return
    case 'ask_consent':
      ctx.out.push(consentButtons(lang, `${answer}\n\n${REASK_CONSENT[lang]}`))
      return
    case 'ask_call_slot':
      ctx.out.push(slotButtons(lang, `${answer}\n\n${REASK_SLOT[lang]}`))
      return
    default:
      ctx.out.push({ kind: 'text', body: answer })
  }
}

/** "lets start new chat": forget everything about this chat and welcome them again. */
function newChat(ctx: Ctx): void {
  const fresh = initialState()
  const keep = { day: ctx.s.day, turnsToday: ctx.s.turnsToday }
  Object.assign(ctx.s, fresh, keep)
  ctx.s.step = 'lang'
  ctx.lang = 'hl'
  ctx.out.push(langList(ctx.lang, NEW_CHAT[ctx.lang]))
}

function back(ctx: Ctx): void {
  const { s } = ctx
  const prev = s.history[s.history.length - 1]
  if (!prev) return toMenu(ctx)
  s.history = s.history.slice(0, -1)
  s.step = prev
  prompt(ctx, prev)
}

function setLang(ctx: Ctx, lang: KakaLang): void {
  ctx.s.lang = lang
  ctx.lang = lang
}

/** Right after a language is picked: a warm word, then the next question in the same bubble. */
function afterLanguage(ctx: Ctx): void {
  const { s, lang } = ctx
  if (s.business || s.businessText) {
    s.history = []
    s.step = 'menu'
    ctx.out.push(menuButtons(s, lang, LANG_ACK[lang]))
    return
  }
  go(ctx, 'business')
  ctx.out.push(businessList(lang, `${LANG_ACK[lang]}\n${ASK_BUSINESS[lang]}`))
}

async function handleTap(ctx: Ctx, rawId: string): Promise<void> {
  const { s } = ctx
  const parts = rawId.split(':')
  const stale = () => {
    ctx.out.push({ kind: 'text', body: STALE_BUTTON[ctx.lang] })
    prompt(ctx, s.step === 'new' ? 'lang' : s.step === 'resume' ? (s.resumeStep ?? 'menu') : s.step)
    if (s.step === 'new') s.step = 'lang'
  }
  if (parts[0] !== ID_PREFIX || parts.length !== 3) return stale()
  const [, scope, value] = parts

  switch (scope) {
    case 'lang': {
      if (!(KAKA_LANGS as readonly string[]).includes(value)) return stale()
      if (s.step === 'business' && s.lang === value) {
        ctx.out.push({ kind: 'text', body: SAME_TAP[ctx.lang] })
        return
      }
      setLang(ctx, value as KakaLang)
      if (s.step !== 'lang' && s.step !== 'new') {
        ctx.out.push({ kind: 'text', body: LANG_SET[ctx.lang] })
        prompt(ctx, s.step)
        return
      }
      return afterLanguage(ctx)
    }
    case 'biz': {
      if (!(BIZ_IDS as readonly string[]).includes(value)) return stale()
      if (s.step === 'menu' && s.business === value) {
        ctx.out.push({ kind: 'text', body: SAME_TAP[ctx.lang] })
        return
      }
      s.business = value as BizId
      if (value !== 'other') s.businessText = null
      if (s.lead.intent && s.lead.name && s.lead.consent == null) return nextLeadStep(ctx)
      return toMenu(ctx)
    }
    case 'nav': {
      if (value === 'menu') return toMenu(ctx)
      if (value === 'back') return back(ctx)
      if (value === 'human') return handoff(ctx, 'asked_for_person')
      if (value === 'continue') {
        const to = s.resumeStep ?? 'menu'
        s.resumeStep = null
        s.step = to
        prompt(ctx, to)
        return
      }
      return stale()
    }
    case 'go': {
      // The same button tapped twice: point up, don't send it all again.
      const target = ({ demo: 'demo', offer: 'offer', plans: 'plans', ask: 'faq' } as Record<string, KakaStep>)[value]
      if (target && s.step === target) {
        ctx.out.push({ kind: 'text', body: SAME_TAP[ctx.lang] })
        return
      }
      const doneIntent = s.lead.intent === 'call' ? 'call' : 'onb'
      if (s.step === 'lead_done' && value === doneIntent) return prompt(ctx, 'lead_done')
      if (value === 'demo') return toStep(ctx, 'demo')
      if (value === 'offer') return toStep(ctx, 'offer')
      if (value === 'plans') return toStep(ctx, 'plans')
      if (value === 'ask') return toStep(ctx, 'faq')
      if (value === 'onb') return startLead(ctx, 'onboarding')
      if (value === 'call') return startLead(ctx, 'call')
      return stale()
    }
    case 'faq': {
      if (value === 'human') return handoff(ctx, 'asked_for_person')
      if (!(FAQ_IDS as readonly string[]).includes(value)) return stale()
      return showFaq(ctx, value as Exclude<FaqId, 'human'>)
    }
    case 'consent': {
      // Tapped again after the link was sent: no second link, no second consent.
      if (s.step === 'lead_done' && s.lead.consent != null) return prompt(ctx, 'lead_done')
      if (s.step !== 'ask_consent' || (value !== 'yes' && value !== 'no')) return stale()
      s.lead.consent = value === 'yes'
      return nextLeadStep(ctx)
    }
    case 'slot': {
      if (s.step === 'lead_done' && s.lead.callSlot) return prompt(ctx, 'lead_done')
      if (s.step !== 'ask_call_slot' || !(value in SLOT_WORDS)) return stale()
      s.lead.callSlot = value as CallSlot
      return finishLead(ctx)
    }
    default:
      return stale()
  }
}

async function handleText(ctx: Ctx, text: string): Promise<void> {
  const { s } = ctx
  const t = norm(text)

  // A photo, file or sticker with no words: Kaka can't act on it here.
  if (/^\[(image|video|document|sticker|audio|location|contacts|message|unsupported)[^\]]*\]$/i.test(t)) {
    if (s.step === 'new') {
      s.step = 'lang'
      prompt(ctx, 'lang')
      return
    }
    return stuck(ctx, s.step === 'resume' ? 'menu' : s.step)
  }

  // Anywhere: new chat, menu, back, person, language.
  if (isNewChatCommand(text)) return newChat(ctx)
  if (isMenuCommand(t)) return toMenu(ctx)
  if (isBackCommand(t)) return back(ctx)
  if (isLanguageCommand(t)) {
    go(ctx, 'lang')
    ctx.out.push(langList(ctx.lang, LANG_PICK_LABEL[ctx.lang]))
    return
  }
  if (wantsHuman(t) && s.step !== 'ask_name' && s.step !== 'ask_city') return handoff(ctx, 'asked_for_person')

  switch (s.step) {
    case 'new': {
      ctx.out.push(langList(ctx.lang, welcome(ctx.k)[ctx.lang]))
      s.step = 'lang'
      return
    }
    case 'lang': {
      // Hi again while we were choosing a language: welcome back warmly, don't scold.
      if (GREETING.test(t) && !KAKA_LANGS.some((l) => matchAny(t, LANG_WORDS[l]))) {
        ctx.out.push(langList(ctx.lang, `${REWELCOME[ctx.lang]}\n${RESUME_LANG[ctx.lang]}`))
        return
      }
      const picked = KAKA_LANGS.find((l) => matchAny(t, LANG_WORDS[l])) ?? detectLanguage(text)
      if (!picked) {
        ctx.out.push(langList(ctx.lang, LANG_HELP[ctx.lang]))
        return
      }
      setLang(ctx, picked)
      return afterLanguage(ctx)
    }
    case 'business': {
      const biz = BIZ_IDS.find((b) => BIZ_WORDS[b].test(t)) ?? BIZ_IDS[Number(t) - 1]
      if (biz) {
        s.business = biz
        s.businessText = null
      } else if (GREETING.test(t)) {
        ctx.out.push(businessList(ctx.lang, `${REWELCOME[ctx.lang]}\n${RESUME_BUSINESS[ctx.lang]}`))
        return
      } else if (looksLikeQuestion(text) && /[?]|kya|what|how|kaise|kitna|क्या|कैसे|काय/u.test(t)) {
        return answerQuestion(ctx, text)
      } else {
        // Their own words for a shop type that is not on the list.
        s.business = 'other'
        s.businessText = shopWords(text)
      }
      if (s.lead.intent && s.lead.name && s.lead.consent == null) return nextLeadStep(ctx)
      return toMenu(ctx)
    }
    case 'ask_name': {
      if (isMidFlowQuestion(text)) return answerThenReask(ctx, text)
      const name = cleanName(text)
      if (!name) {
        ctx.out.push({ kind: 'text', body: NAME_INVALID[ctx.lang] })
        return
      }
      s.lead.name = name
      return nextLeadStep(ctx)
    }
    case 'ask_city': {
      if (isMidFlowQuestion(text)) return answerThenReask(ctx, text)
      const city = cleanName(text)
      if (!city || city.split(' ').length > 3) {
        ctx.out.push({ kind: 'text', body: CITY_INVALID[ctx.lang] })
        return
      }
      s.lead.city = city
      return nextLeadStep(ctx)
    }
    case 'ask_consent': {
      if (YES.test(t)) {
        s.lead.consent = true
        return nextLeadStep(ctx)
      }
      if (NO.test(t)) {
        s.lead.consent = false
        return nextLeadStep(ctx)
      }
      if (isMidFlowQuestion(text) || looksLikeQuestion(text)) return answerThenReask(ctx, text)
      ctx.out.push(consentButtons(ctx.lang, CONSENT_UNCLEAR[ctx.lang]))
      return
    }
    case 'ask_call_slot': {
      const slot = (Object.keys(SLOT_WORDS) as CallSlot[]).find((sl) => SLOT_WORDS[sl].test(t))
      if (slot) {
        s.lead.callSlot = slot
        return finishLead(ctx)
      }
      if (isMidFlowQuestion(text)) return answerThenReask(ctx, text)
      ctx.out.push(slotButtons(ctx.lang))
      return
    }
    default: {
      // Choice steps: menu, demo, offer, faq, answered, lead_done, resume.
      if (GREETING.test(t) && t.split(/\s+/).length <= 3) {
        ctx.s.history = []
        ctx.s.step = 'menu'
        ctx.out.push(menuButtons(s, ctx.lang, REWELCOME[ctx.lang]))
        return
      }
      if (s.step === 'menu' || s.step === 'lead_done' || s.step === 'resume') {
        if (matchAny(t, MENU_CHOICE.demo)) return toStep(ctx, 'demo')
        if (/^2$/.test(t)) return toStep(ctx, 'offer')
      }
      if (s.step === 'offer' || s.step === 'plans' || s.step === 'answered') {
        if (matchAny(t, OFFER_CHOICE.onboarding)) return startLead(ctx, 'onboarding')
        if (matchAny(t, OFFER_CHOICE.call) && t.split(/\s+/).length <= 4) return startLead(ctx, 'call')
        if (matchAny(t, OFFER_CHOICE.ask) && t.split(/\s+/).length <= 3) return toStep(ctx, 'faq')
      }
      if (s.step === 'faq') {
        const n = Number(t)
        if (Number.isInteger(n) && n >= 1 && n <= FAQ_IDS.length) {
          const f = FAQ_IDS[n - 1]
          if (f === 'human') return handoff(ctx, 'asked_for_person')
          return showFaq(ctx, f)
        }
      }
      if (s.step === 'demo' && /^1$/.test(t)) return toStep(ctx, 'offer')
      if (t.length <= 2 && !looksLikeQuestion(text)) return stuck(ctx, s.step === 'resume' ? 'menu' : s.step)
      return answerQuestion(ctx, text)
    }
  }
}

/**
 * One turn of the journey. Pure apart from `deps.askAi`; the caller
 * sends `messages`, saves `state` and acts on `effects`.
 */
export async function nextTurn(prev: KakaState, input: KakaInput, deps: KakaDeps): Promise<TurnResult> {
  const k = deps.knowledge ?? KAKA_KNOWLEDGE
  const s: KakaState = structuredClone(prev)
  const nowIso = deps.now.toISOString()
  const today = nowIso.slice(0, 10)
  const text = input.kind === 'text' ? input.text : ''

  // Language: typed text that clearly reads as another language switches Kaka.
  if (input.kind === 'text' && s.step !== 'ask_name' && s.step !== 'ask_city') {
    const detected = detectLanguage(text)
    if (detected && (s.lang == null || text.trim().split(/\s+/).length >= 3)) s.lang = detected
  }
  const ctx: Ctx = { s, lang: s.lang ?? 'hl', k, deps, out: [], effects: [] }

  const finish = (): TurnResult => {
    s.updatedAt = nowIso
    return { messages: ctx.out, state: s, effects: ctx.effects }
  }

  // STOP / START work in every mode.
  if (input.kind === 'text' && isStopCommand(text)) {
    if (s.mode !== 'stopped') {
      s.mode = 'stopped'
      ctx.effects.push({ type: 'opt_out' })
      ctx.out.push({ kind: 'text', body: STOPPED[ctx.lang] })
    }
    return finish()
  }
  if (s.mode === 'stopped') {
    if (input.kind === 'text' && isStartCommand(text)) {
      s.mode = 'bot'
      ctx.effects.push({ type: 'opt_in' })
      ctx.out.push({ kind: 'text', body: RESTARTED[ctx.lang] })
      if (!s.lang) {
        s.step = 'lang'
        prompt(ctx, 'lang')
      } else {
        toMenu(ctx)
      }
    }
    // Anything else while stopped: stay silent.
    return finish()
  }

  // Daily cap: stops runaway loops and hands over to a person once.
  if (s.day !== today) {
    s.day = today
    s.turnsToday = 0
  }
  s.turnsToday += 1
  if (s.turnsToday > MAX_TURNS_PER_DAY) {
    if (s.mode !== 'human') {
      s.mode = 'human'
      s.lastHoldingAt = nowIso
      ctx.effects.push({ type: 'handoff', reason: 'too_many_turns' })
      ctx.out.push({ kind: 'text', body: TOO_MANY[ctx.lang] })
    }
    return finish()
  }

  // A person has the chat: Kaka stays quiet except "menu" (back to
  // Kaka) and one holding reply per window, so "ok?" or "kitna time?"
  // never goes unanswered.
  if (s.mode === 'human') {
    const backToBot =
      (input.kind === 'text' && (isMenuCommand(text) || /^(kaka|kakaji|काका|काकाजी)$/u.test(norm(text)))) ||
      (input.kind === 'tap' && input.id === id('nav', 'menu'))
    if (backToBot) {
      s.mode = 'bot'
      toMenu(ctx)
      return finish()
    }
    const last = s.lastHoldingAt ? new Date(s.lastHoldingAt).getTime() : 0
    if (deps.now.getTime() - last >= HOLDING_WINDOW_MS) {
      s.lastHoldingAt = nowIso
      ctx.out.push({ kind: 'text', body: HUMAN_HOLDING[ctx.lang] })
    }
    return finish()
  }

  // Back after a long gap: offer to continue, unless they tapped a button
  // (that is a clear choice) or typed a command.
  const idleMs = s.updatedAt ? deps.now.getTime() - new Date(s.updatedAt).getTime() : 0
  if (
    input.kind === 'text' &&
    idleMs > SESSION_TIMEOUT_MS &&
    !['new', 'lang', 'resume'].includes(s.step) &&
    !isMenuCommand(text) &&
    !wantsHuman(text)
  ) {
    s.resumeStep = s.step === 'lead_done' ? 'menu' : s.step
    s.step = 'resume'
    ctx.out.push({
      kind: 'buttons',
      body: TIMEOUT_RESUME[ctx.lang],
      buttons: [
        { id: id('nav', 'continue'), title: BUTTONS.continue[ctx.lang] },
        { id: id('nav', 'menu'), title: BUTTONS.menu[ctx.lang] },
      ],
    })
    return finish()
  }

  if (input.kind === 'tap') {
    if (s.step === 'new') {
      // A tap before any state (e.g. state was cleared): start properly.
      s.step = 'lang'
      prompt(ctx, 'lang')
      return finish()
    }
    await handleTap(ctx, input.id)
  } else {
    await handleText(ctx, text)
  }
  return finish()
}

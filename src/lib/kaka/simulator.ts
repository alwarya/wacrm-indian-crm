// ============================================================
// Local Kaka chat simulator: talk to Kaka on your own computer.
//
// It runs the SAME journey code as production (`nextTurn` in
// journey.ts, the copy in copy.ts, the facts in knowledge.ts). The only
// difference is where the replies go: here they are printed instead of
// being sent to the WhatsApp Cloud API, so nothing reaches WhatsApp and
// nothing is charged by Meta. Typed questions that match no fixed topic
// get the same answer production gives when the AI is off (no AI call).
//
// The CLI is scripts/kaka-sim.ts (`npm run test:kaka`).
// ============================================================

import { ASK_NAME, ASK_NAME_CALL, askCity, demoKey } from './copy'
import { initialState, nextTurn, type KakaEffect, type KakaInput, type KakaState, type OutMessage } from './journey'
import { KAKA_KNOWLEDGE } from './knowledge'

/** One step of a script: typed text, or a tap on a button / list row by its visible title. */
export type SimStep = { say: string } | { tap: string }

export interface SimTurn {
  input: KakaInput
  /** What the owner did, as a person would describe it. */
  label: string
  messages: OutMessage[]
  effects: KakaEffect[]
  before: KakaState
  state: KakaState
  flags: string[]
}

export interface SimChat {
  state: KakaState
  turns: SimTurn[]
  now: Date
}

/** The owner's WhatsApp number in the simulator (a made-up test number). */
export const SIM_PHONE10 = '9876543210'

export function newChat(start = new Date('2026-12-19T10:00:00+05:30')): SimChat {
  return { state: initialState(), turns: [], now: start }
}

// ---------- showing messages ----------

/** A message as the owner would see it on WhatsApp, with buttons as [ Button ]. */
export function formatMessage(m: OutMessage): string {
  const lines = [m.body]
  if (m.kind === 'buttons') lines.push(m.buttons.map((b) => `[ ${b.title} ]`).join(' '))
  if (m.kind === 'list') {
    lines.push(`[ ☰ ${m.buttonLabel} ]`)
    m.rows.forEach((r, i) => lines.push(`   ${i + 1}. ${r.title}`))
  }
  if (m.kind !== 'text' && m.footer) lines.push(`(${m.footer})`)
  return lines.join('\n')
}

/** Buttons or list rows of the newest interactive message, in the order shown. */
export function tappable(chat: SimChat): Array<{ id: string; title: string }> {
  for (let t = chat.turns.length - 1; t >= 0; t--) {
    const msgs = chat.turns[t].messages
    for (let i = msgs.length - 1; i >= 0; i--) {
      const m = msgs[i]
      if (m.kind === 'buttons') return m.buttons
      if (m.kind === 'list') return m.rows.map((r) => ({ id: r.id, title: r.title }))
    }
  }
  return []
}

// ---------- state ----------

/** Turns since the last "new chat" (a reset clears the language). */
function currentTurns(chat: SimChat): SimTurn[] {
  let from = 0
  chat.turns.forEach((t, i) => {
    if (t.before.lang && !t.state.lang) from = i + 1
  })
  return chat.turns.slice(from)
}

function signupLinkSent(chat: SimChat): boolean {
  const url = KAKA_KNOWLEDGE.persona.signupUrl
  return currentTurns(chat).some((t) => t.messages.some((m) => m.body.includes(url)))
}

function planShown(chat: SimChat): string {
  let shown = 'none'
  for (const t of currentTurns(chat)) {
    if (t.state.step === 'offer') shown = 'short price (Dukaan)'
    if (t.state.step === 'plans') shown = 'all plans'
  }
  return shown
}

/** What Show State prints: why Kaka replied the way he did. */
export function stateSummary(chat: SimChat): Record<string, string> {
  const s = chat.state
  return {
    step: s.step,
    lang: s.lang ?? '-',
    name: s.lead.name ?? '-',
    business_type: s.business === 'other' ? `other (${s.businessText ?? ''})` : (s.business ?? '-'),
    city: s.lead.city ?? '-',
    intent: s.lead.intent ?? '-',
    plan: planShown(chat),
    consent: s.lead.consent == null ? '-' : s.lead.consent ? 'yes' : 'no',
    signup_link_sent: signupLinkSent(chat) ? 'yes' : 'no',
    mode: s.mode,
  }
}

export function formatState(summary: Record<string, string>): string {
  return Object.entries(summary)
    .map(([k, v]) => `${k}=${v}`)
    .join(' · ')
}

// ---------- FAIL checks ----------

const EN_WORDS = /\b(the|you|your|is|are|we|our|what|which|for|to|and|will|can|this|that|with|of|shop|please|here|get)\b/gi
const HL_WORDS = /\b(hai|hain|ji|aap|aapka|aapki|aapke|kya|nahi|ke|ka|ki|mein|karein|kijiye|hum|main|bhi|se|ko|ye|wo|abhi|liya|jaata|dekhein|bataiye|chahiye)\b/gi

function looksEnglish(body: string): boolean {
  const text = body
    .split('\n')
    .filter((l) => !/https?:\/\//.test(l))
    .join(' ')
  const en = text.match(EN_WORDS)?.length ?? 0
  const hl = text.match(HL_WORDS)?.length ?? 0
  return en >= 3 && hl === 0
}

const NAME_QUESTIONS = [...Object.values(ASK_NAME), ...Object.values(ASK_NAME_CALL)]

/** The FAIL rules from the brief, checked after every turn. */
export function checkTurn(chat: SimChat, turn: SimTurn): string[] {
  const flags: string[] = []
  const { before, state, messages } = turn
  const earlier = chat.turns.flatMap((t) => t.messages.map((m) => m.body)).filter((b) => b.length >= 15)

  for (const m of messages) {
    if (earlier.includes(m.body)) flags.push('identical message repeated')
    if (m.kind === 'buttons' && m.buttons.length > 2) flags.push(`more than 2 buttons (${m.buttons.length})`)
    if (state.lang === 'hl' && looksEnglish(m.body)) flags.push('English reply to Hinglish user')
    if (before.lang && state.lang && m.kind === 'list' && m.rows[0]?.id.startsWith('k1:lang:') && turn.input.kind === 'text' && !/language|bhasha|भाषा/i.test(turn.input.text)) {
      flags.push('known slot re-asked: language')
    }
    if ((before.business || before.businessText) && m.kind === 'list' && m.rows[0]?.id.startsWith('k1:biz:')) {
      flags.push('known slot re-asked: business type')
    }
    if (before.lead.name && NAME_QUESTIONS.includes(m.body)) flags.push('known slot re-asked: name')
    if (before.lead.name && before.lead.city && Object.values(askCity(before.lead.name)).includes(m.body)) {
      flags.push('known slot re-asked: city')
    }
  }
  if (state.step === 'ask_consent' && before.lead.consent != null) flags.push('consent asked again')
  if (state.step === 'ask_consent' && before.step !== 'ask_consent' && !state.lead.intent) flags.push('consent asked before Start free')
  if (state.step === 'demo' && before.step !== 'demo' && demoKey(state.business, state.businessText) === 'other') {
    flags.push(`generic example instead of business-specific (${state.businessText ?? 'no shop type'})`)
  }
  const url = KAKA_KNOWLEDGE.persona.signupUrl
  if (signupLinkSent(chat) && messages.some((m) => m.body.includes(url))) flags.push('signup link sent again')
  return [...new Set(flags)]
}

// ---------- running ----------

function describe(input: KakaInput, title?: string): string {
  return input.kind === 'text' ? `type: ${input.text}` : `tap: ${title ?? input.id}`
}

/** One owner action through the real journey. */
export async function send(chat: SimChat, input: KakaInput, title?: string): Promise<SimTurn> {
  chat.now = new Date(chat.now.getTime() + 30_000)
  const before = chat.state
  const r = await nextTurn(before, input, { now: chat.now, phone10: SIM_PHONE10 })
  const turn: SimTurn = { input, label: describe(input, title), messages: r.messages, effects: r.effects, before, state: r.state, flags: [] }
  turn.flags = checkTurn(chat, turn)
  chat.turns.push(turn)
  chat.state = r.state
  return turn
}

/** Every button and list row Kaka has sent so far, newest first (old ones can still be tapped on WhatsApp). */
function allTappable(chat: SimChat): Array<{ id: string; title: string }> {
  const out: Array<{ id: string; title: string }> = []
  for (let t = chat.turns.length - 1; t >= 0; t--) {
    const msgs = chat.turns[t].messages
    for (let i = msgs.length - 1; i >= 0; i--) {
      const m = msgs[i]
      if (m.kind === 'buttons') out.push(...m.buttons)
      if (m.kind === 'list') out.push(...m.rows.map((r) => ({ id: r.id, title: r.title })))
    }
  }
  return out
}

/**
 * Tap a button or list row by its visible title (as the owner would), or
 * by its number on Kaka's last message. A title can also match a button on
 * an older message, as on WhatsApp.
 */
export async function tapByTitle(chat: SimChat, title: string): Promise<SimTurn> {
  const options = tappable(chat)
  const n = Number(title)
  const byTitle = (o: { title: string }) => o.title.toLowerCase() === title.toLowerCase()
  const hit =
    Number.isInteger(n) && n >= 1 && n <= options.length ? options[n - 1] : (options.find(byTitle) ?? allTappable(chat).find(byTitle))
  if (!hit) throw new Error(`No button "${title}" on Kaka's last message. Shown: ${options.map((o) => o.title).join(', ') || 'none'}`)
  return send(chat, { kind: 'tap', id: hit.id }, hit.title)
}

export async function runSteps(steps: SimStep[], chat = newChat()): Promise<SimChat> {
  for (const st of steps) {
    if ('say' in st) await send(chat, { kind: 'text', text: st.say })
    else await tapByTitle(chat, st.tap)
  }
  return chat
}

// ---------- the 5 test scripts ----------

export interface SimScript {
  id: string
  title: string
  /** Why extra steps were added to the owner's list (Kaka asks the language first, etc.). */
  note?: string
  steps: SimStep[]
  /** Extra checks for this script, on the finished chat. */
  check?: (chat: SimChat) => string[]
}

export const SIM_SCRIPTS: SimScript[] = [
  {
    id: 'A',
    title: 'Hi -> Medical -> See price -> Start free -> Yes please',
    note: 'Kaka asks the language before the shop type, and asks name and city before consent, so those taps and answers are added.',
    steps: [
      { say: 'Hi' },
      { tap: 'English' },
      { tap: 'Medical / Pharmacy' },
      { tap: 'See the price' },
      { tap: 'Start free' },
      { say: 'Alwarya' },
      { say: 'Nagpur' },
      { tap: 'Yes, please' },
    ],
  },
  {
    id: 'B',
    title: 'Hi -> Coaching -> demo dikhao -> fees kitni hai -> start free',
    note: 'Kaka asks the language first, so Hinglish is tapped after Hi. Coaching is not on the shop list, so it is typed.',
    steps: [{ say: 'Hi' }, { tap: 'Hinglish' }, { say: 'Coaching' }, { say: 'demo dikhao' }, { say: 'fees kitni hai' }, { say: 'start free' }],
  },
  {
    id: 'C',
    title: 'Mid-flow "lets start new chat" must fully reset',
    steps: [
      { say: 'Hi' },
      { tap: 'Hinglish' },
      { tap: 'Kirana / General store' },
      { tap: 'Daam jaanein' },
      { tap: 'Free shuru karein' },
      { say: 'Ramesh' },
      { say: 'lets start new chat' },
    ],
    check: (chat) => {
      const s = chat.state
      const reset = !s.lang && !s.business && !s.lead.name && !s.lead.intent && (s.step === 'new' || s.step === 'lang')
      return reset ? [] : [`did not fully reset (step=${s.step}, name=${s.lead.name ?? '-'}, business=${s.business ?? '-'})`]
    },
  },
  {
    id: 'D',
    title: 'Mid-flow free text: "GST lagega kya?" / "mera number ban toh nahi hoga?" -> answer, then same step',
    note: 'Asked while Kaka waits for the city.',
    steps: [
      { say: 'Hi' },
      { tap: 'Hinglish' },
      { tap: 'Kirana / General store' },
      { tap: 'Daam jaanein' },
      { tap: 'Free shuru karein' },
      { say: 'Ramesh' },
      { say: 'GST lagega kya?' },
      { say: 'mera number ban toh nahi hoga?' },
      { say: 'Nagpur' },
    ],
    check: (chat) => {
      const flags: string[] = []
      const q = chat.turns.filter((t) => /GST lagega|ban toh/.test(t.input.kind === 'text' ? t.input.text : ''))
      for (const t of q) {
        const text = t.input.kind === 'text' ? t.input.text : ''
        if (t.state.lead.city === text.trim()) flags.push(`question saved as the city: "${text}"`)
        if (t.state.step !== 'ask_city') flags.push(`did not return to the city question after "${text}" (step=${t.state.step})`)
        const answer = t.messages.map((m) => m.body).join(' ')
        if (/GST/.test(text) && !/GST/.test(answer)) flags.push('GST question not answered')
        if (/ban/.test(text) && !/official|block|ban|बैन/i.test(answer)) flags.push('ban question not answered')
      }
      return flags
    },
  },
  {
    id: 'E',
    title: 'Tap the same button twice + type "price" after the signup link',
    note: '"Daam jaanein" is tapped twice early on, and "Haan ji" twice at the end.',
    steps: [
      { say: 'Hi' },
      { tap: 'Hinglish' },
      { tap: 'Kirana / General store' },
      { tap: 'Daam jaanein' },
      { tap: 'Daam jaanein' },
      { tap: 'Free shuru karein' },
      { say: 'Ramesh' },
      { say: 'Nagpur' },
      { tap: 'Haan ji' },
      { tap: 'Haan ji' },
      { say: 'price' },
    ],
  },
]

export async function runScript(script: SimScript): Promise<{ chat: SimChat; flags: string[] }> {
  const chat = await runSteps(script.steps)
  const flags = [...chat.turns.flatMap((t, i) => t.flags.map((f) => `turn ${i + 1}: ${f}`)), ...(script.check?.(chat) ?? [])]
  return { chat, flags }
}

/** A whole transcript as plain text: each owner action, Kaka's replies, then the state in brackets. */
export function transcript(chat: SimChat): string {
  const out: string[] = []
  const replay = newChat()
  chat.turns.forEach((t, i) => {
    replay.turns.push(t)
    replay.state = t.state
    out.push(`${i + 1}. You ${t.label}`)
    if (t.messages.length === 0) out.push('   Kaka: (no reply)')
    for (const m of t.messages) out.push(`   Kaka: ${formatMessage(m).replace(/\n/g, '\n         ')}`)
    out.push(`   {${formatState(stateSummary(replay))}}`)
    if (t.flags.length) out.push(`   FAIL: ${t.flags.join('; ')}`)
    out.push('')
  })
  return out.join('\n')
}

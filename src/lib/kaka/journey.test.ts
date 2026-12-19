import { describe, expect, it } from 'vitest'
import { INTERACTIVE_LIMITS } from '@/lib/whatsapp/meta-api'
import { validateInteractivePayload } from '@/lib/whatsapp/interactive'
import {
  BIZ_IDS,
  BIZ_LABELS,
  BUTTONS,
  FAQ_IDS,
  FAQ_LABELS,
  FOOTER,
  LANG_PICK_LABEL,
  faqAnswer,
  offerMessage,
} from './copy'
import { checkReply } from './guardrails'
import {
  HOLDING_WINDOW_MS,
  initialState,
  nextTurn,
  SESSION_TIMEOUT_MS,
  type KakaDeps,
  type KakaInput,
  type KakaState,
  type OutMessage,
  type TurnResult,
} from './journey'
import { KAKA_KNOWLEDGE } from './knowledge'
import { KAKA_LANGS } from './language'

const T0 = new Date('2026-12-19T10:00:00Z')

function deps(over: Partial<KakaDeps> = {}): KakaDeps {
  return { now: T0, phone10: '9876543210', ...over }
}

/** Run a scripted conversation; returns every turn's result. */
async function run(inputs: KakaInput[], start: KakaState = initialState(), d: KakaDeps = deps()) {
  let state = start
  const turns: TurnResult[] = []
  for (const input of inputs) {
    const r = await nextTurn(state, input, d)
    turns.push(r)
    state = r.state
  }
  return { turns, state, last: turns[turns.length - 1] }
}

const tap = (id: string): KakaInput => ({ kind: 'tap', id })
const say = (text: string): KakaInput => ({ kind: 'text', text })

function bodies(r: TurnResult): string {
  return r.messages.map((m) => m.body).join('\n---\n')
}

function ids(m: OutMessage | undefined): string[] {
  if (!m) return []
  if (m.kind === 'buttons') return m.buttons.map((b) => b.id)
  if (m.kind === 'list') return m.rows.map((r) => r.id)
  return []
}

/** Gets a fresh owner to the main menu in Hinglish as a kirana shop. */
const TO_MENU: KakaInput[] = [say('Hi'), tap('k1:lang:hl'), tap('k1:biz:kirana')]

describe('welcome and language', () => {
  it('greets with Kaka and a language list on the first message', async () => {
    const { last, state } = await run([say('Hi')])
    expect(last.messages).toHaveLength(1)
    const m = last.messages[0]
    expect(m.kind).toBe('list')
    expect(m.body).toContain('Kaka')
    expect(ids(m)).toEqual(['k1:lang:en', 'k1:lang:hi', 'k1:lang:hl', 'k1:lang:mr'])
    expect(state.step).toBe('lang')
  })

  it('asks the business type after a language is tapped', async () => {
    const { last, state } = await run([say('Hi'), tap('k1:lang:mr')])
    expect(state.lang).toBe('mr')
    expect(last.messages[0].kind).toBe('list')
    expect(ids(last.messages[0])).toHaveLength(10)
    expect(last.messages[0].body).toMatch(/शेठजी/)
  })

  it('accepts a typed language instead of a tap', async () => {
    const { state, last } = await run([say('Hi'), say('marathi')])
    expect(state.lang).toBe('mr')
    expect(state.step).toBe('business')
    expect(bodies(last)).toContain('मराठीत')
  })

  it('switches language when the owner writes in another one', async () => {
    const { state, last } = await run([...TO_MENU, say('तुमची किंमत किती आहे सांगा')])
    expect(state.lang).toBe('mr')
    expect(bodies(last)).toContain('प्लॅन')
  })
})

describe('business type selection', () => {
  it('goes to the main menu with demo, pricing and person buttons', async () => {
    const { last, state } = await run(TO_MENU)
    expect(state.business).toBe('kirana')
    const m = last.messages[0]
    expect(m.kind).toBe('buttons')
    expect(ids(m)).toEqual(['k1:go:demo', 'k1:go:offer', 'k1:nav:human'])
    expect(m.body).toContain('Kirana')
  })

  it('understands a typed shop type', async () => {
    const { state } = await run([say('Hi'), tap('k1:lang:hl'), say('mera kapde ka dukaan hai')])
    expect(state.business).toBe('clothes')
    expect(state.step).toBe('menu')
  })

  it('keeps an unlisted shop type in the owner\'s words', async () => {
    const { state, last } = await run([say('Hi'), tap('k1:lang:en'), say('Jewellery')])
    expect(state.business).toBe('other')
    expect(state.businessText).toBe('Jewellery')
    expect(last.messages[0].body).toContain('Jewellery')
  })
})

describe('demo and offer', () => {
  it('shows a sample enquiry for the shop type, then the offer', async () => {
    const { turns, state } = await run([...TO_MENU, tap('k1:go:demo'), tap('k1:go:offer')])
    const demo = turns[3]
    expect(demo.messages[0].body).toContain('atta')
    expect(ids(demo.messages[0])).toEqual(['k1:go:offer', 'k1:nav:menu', 'k1:nav:human'])
    const offer = turns[4]
    expect(offer.messages[0].body).toContain('₹499')
    expect(ids(offer.messages[1])).toEqual(['k1:go:onb', 'k1:go:call', 'k1:go:ask'])
    expect(state.step).toBe('offer')
  })

  it('uses the salon sample for a salon', async () => {
    const { last } = await run([say('Hi'), tap('k1:lang:en'), tap('k1:biz:salon'), tap('k1:go:demo')])
    expect(last.messages[0].body).toMatch(/appointment/i)
  })
})

describe('pricing and offer questions', () => {
  it('answers a typed GST question with the price and "GST not charged currently"', async () => {
    const { last } = await run([say('Hi'), tap('k1:lang:en'), tap('k1:biz:kirana'), say('Is GST included?')])
    const text = bodies(last)
    expect(text).toContain('FolloUp plans (GST not charged currently):')
    expect(text).toContain('₹499 / a month')
    expect(text).toContain("No GST is charged for now. If that changes, we'll tell you before your next payment.")
    expect(text).not.toContain('+ GST')
  })

  it('answers a typed price question from the knowledge config', async () => {
    const { last } = await run([...TO_MENU, say('kitna paisa lagega mahine ka?')])
    const text = bodies(last)
    for (const p of KAKA_KNOWLEDGE.pricing.plans) expect(text).toContain(p.name)
    // No GSTIN yet, so no GST is charged: prices alone, never "+ GST".
    expect(text).toContain('₹499 / mahina')
    expect(text).toContain('₹5,988 / saal')
    expect(text).toContain('₹11,988 / saal')
    expect(text).toContain('abhi GST nahi liya jaata')
    expect(text).toContain('Agar ye badla, to agli payment se pehle hum aapko batayenge.')
    expect(text).not.toContain('+ GST')
    expect(text).not.toMatch(/mahine free|muft/i)
    // Features that are not live yet are not promised; Kaka will confirm them.
    expect(text).toMatch(/confirm/i)
    expect(checkReply(text).ok).toBe(true)
  })

  it('answers a discount question with the real plans and no invented offer', async () => {
    const { last } = await run([...TO_MENU, say('koi discount ya offer hai kya?')])
    const text = bodies(last)
    expect(text).toContain('₹499')
    expect(text).not.toMatch(/\d+\s*%/)
    expect(checkReply(text).ok).toBe(true)
  })

  it('answers the referral question with ₹50 and ₹600 and says payout is to be confirmed', async () => {
    const { last } = await run([...TO_MENU, tap('k1:go:ask'), tap('k1:faq:referral')])
    expect(bodies(last)).toContain('₹50')
    expect(bodies(last)).toContain('₹600')
    expect(bodies(last)).toMatch(/confirm/i)
  })

  it('never offers an AI answer that invents a price', async () => {
    const askAi = async () => null // the handler returns null when the guard blocks
    const { last } = await run([...TO_MENU, say('Can I use FolloUp for two shops with one login?')], initialState(), deps({ askAi }))
    expect(bodies(last)).toMatch(/pakka nahi|not fully sure/i)
    expect(ids(last.messages[0])).toContain('k1:nav:human')
  })

  it('passes a safe AI answer through with next-step buttons', async () => {
    const askAi = async () => 'Haan Seth ji, staff ke liye alag login milta hai.'
    const { last } = await run([...TO_MENU, say('Kya mere staff ka alag login ho sakta hai?')], initialState(), deps({ askAi }))
    expect(last.messages[0].body).toContain('staff')
    expect(ids(last.messages[1])).toEqual(['k1:go:onb', 'k1:go:call', 'k1:nav:menu'])
  })

  it('declines tax and legal advice', async () => {
    const { last } = await run([...TO_MENU, say('GST return filing kaise karu?')])
    expect(bodies(last)).toMatch(/CA/)
  })
})

describe('lead capture', () => {
  it('collects name and city one at a time, asks consent, then sends the signup link', async () => {
    const { turns, state } = await run([
      ...TO_MENU,
      tap('k1:go:offer'),
      tap('k1:go:onb'),
      say('Ramesh Patil'),
      say('Nagpur'),
      tap('k1:consent:yes'),
    ])
    expect(bodies(turns[4])).toMatch(/naam/i)
    expect(bodies(turns[5])).toMatch(/shehar/i)
    expect(ids(turns[6].messages[0])).toEqual(['k1:consent:yes', 'k1:consent:no', 'k1:nav:menu'])
    const done = turns[7]
    expect(bodies(done)).toContain('https://folloup.in/signup?phone=9876543210')
    const lead = done.effects.find((e) => e.type === 'lead')
    expect(lead).toMatchObject({
      type: 'lead',
      business: 'kirana',
      lang: 'hl',
      lead: { intent: 'onboarding', name: 'Ramesh Patil', city: 'Nagpur', consent: true },
    })
    expect(state.step).toBe('lead_done')
  })

  it('asks the shop type inside the lead when it is not known yet', async () => {
    const start = { ...initialState(), step: 'offer' as const, lang: 'en' as const }
    const { turns } = await run([tap('k1:go:call'), say('Sunita'), tap('k1:biz:medical'), say('Pune'), tap('k1:consent:yes'), tap('k1:slot:evening')], start)
    expect(turns[1].messages[0].kind).toBe('list') // shop type list
    expect(bodies(turns[2])).toMatch(/city/i)
    const done = turns[5]
    expect(done.effects.map((e) => e.type)).toEqual(['lead', 'handoff'])
    expect(bodies(done)).toMatch(/evening/i)
  })

  it('respects a no to follow-up', async () => {
    const { last } = await run([...TO_MENU, tap('k1:go:onb'), say('Ramesh'), say('Nagpur'), tap('k1:consent:no')])
    const lead = last.effects.find((e) => e.type === 'lead')
    expect(lead && lead.type === 'lead' && lead.lead.consent).toBe(false)
    expect(bodies(last)).toMatch(/follow-up nahi/)
  })

  it('rejects a sentence or a link typed as a name', async () => {
    const { last, state } = await run([...TO_MENU, tap('k1:go:onb'), say('http://spam.example')])
    expect(state.step).toBe('ask_name')
    expect(bodies(last)).toMatch(/sirf apna naam/)
  })
})

describe('human handoff', () => {
  it('hands over on the button and goes quiet apart from one holding reply per window', async () => {
    const { turns, state } = await run([...TO_MENU, tap('k1:nav:human'), say('ok'), say('kitna time lagega?')])
    expect(turns[3].effects).toEqual([{ type: 'handoff', reason: 'asked_for_person' }])
    expect(state.mode).toBe('human')
    // The first follow-up ("ok") always gets one holding reply…
    expect(turns[4].messages).toHaveLength(1)
    expect(bodies(turns[4])).toMatch(/team tak pahunch/)
    // …then Kaka stays quiet for the rest of the window.
    expect(turns[5].messages).toHaveLength(0)
  })

  it('answers again once the window has passed', async () => {
    const first = await run([...TO_MENU, tap('k1:nav:human'), say('ok')])
    const later = new Date(T0.getTime() + HOLDING_WINDOW_MS + 1000)
    const r = await nextTurn(first.state, say('ok?'), deps({ now: later }))
    expect(r.messages).toHaveLength(1)
    expect(r.messages[0].body).toMatch(/team/i)
  })

  it('comes back to Kaka when the owner types menu', async () => {
    const { last, state } = await run([...TO_MENU, say('mujhe insaan se baat karni hai'), say('menu')])
    expect(state.mode).toBe('bot')
    expect(ids(last.messages[0])).toEqual(['k1:go:demo', 'k1:go:offer', 'k1:nav:human'])
  })
})

describe('stop and start', () => {
  it('confirms STOP once, then stays silent, and START resumes', async () => {
    const { turns, state } = await run([...TO_MENU, say('STOP'), say('hello?'), tap('k1:go:demo'), say('start')])
    expect(turns[3].effects).toEqual([{ type: 'opt_out' }])
    expect(bodies(turns[3])).toMatch(/START/)
    expect(turns[4].messages).toHaveLength(0)
    expect(turns[5].messages).toHaveLength(0)
    expect(turns[6].effects).toEqual([{ type: 'opt_in' }])
    expect(state.mode).toBe('bot')
  })

  it('understands stop in Hindi and Marathi', async () => {
    for (const word of ['बंद करो', 'नको', 'band karo']) {
      const { state } = await run([...TO_MENU, say(word)])
      expect(state.mode).toBe('stopped')
    }
  })

  it('does not treat a question about STOP as an opt-out', async () => {
    const { state } = await run([...TO_MENU, say('How does STOP work for broadcasts?')])
    expect(state.mode).toBe('bot')
  })
})

describe('wrong clicks, old buttons, timeouts and typing', () => {
  it('re-shows the current step for a button from an older journey version', async () => {
    const { last, state } = await run([...TO_MENU, tap('k0:go:demo')])
    expect(bodies(last)).toMatch(/purane message/)
    expect(state.step).toBe('menu')
    expect(ids(last.messages[1])).toEqual(['k1:go:demo', 'k1:go:offer', 'k1:nav:human'])
  })

  it('ignores a consent button tapped outside the consent step', async () => {
    const { state, last } = await run([...TO_MENU, tap('k1:consent:yes')])
    expect(state.lead.consent).toBeNull()
    expect(bodies(last)).toMatch(/purane message/)
  })

  it('offers to continue after a day away, and continues where it stopped', async () => {
    const mid = await run([...TO_MENU, tap('k1:go:onb')])
    const later = new Date(T0.getTime() + SESSION_TIMEOUT_MS + 60_000)
    const r1 = await nextTurn(mid.state, say('hello'), deps({ now: later }))
    expect(ids(r1.messages[0])).toEqual(['k1:nav:continue', 'k1:nav:menu', 'k1:nav:human'])
    const r2 = await nextTurn(r1.state, tap('k1:nav:continue'), deps({ now: later }))
    expect(r2.state.step).toBe('ask_name')
  })

  it('goes back one step on "back"', async () => {
    const { state } = await run([...TO_MENU, tap('k1:go:demo'), tap('k1:go:offer'), say('back')])
    expect(state.step).toBe('demo')
  })

  it('answers a typed number on the topic list', async () => {
    const { last } = await run([...TO_MENU, tap('k1:go:ask'), say('4')])
    expect(bodies(last)).toMatch(/official/i)
  })

  it('asks to tap when a photo arrives with no words', async () => {
    const { last, state } = await run([...TO_MENU, say('[image]')])
    expect(state.step).toBe('menu')
    expect(bodies(last)).toMatch(/option/i)
  })

  it('hands over after too many messages in one day', async () => {
    let state = (await run(TO_MENU)).state
    const effects: string[] = []
    for (let i = 0; i < 80; i++) {
      const r = await nextTurn(state, say('1'), deps())
      effects.push(...r.effects.map((e) => e.type))
      state = r.state
    }
    expect(effects).toContain('handoff')
    expect(state.mode).toBe('human')
  })
})

describe('Meta limits on every message', () => {
  it('keeps every button and row label within Meta limits in all languages', () => {
    for (const lang of KAKA_LANGS) {
      for (const b of Object.values(BUTTONS)) {
        expect(b[lang].length, `${lang} button ${b[lang]}`).toBeLessThanOrEqual(INTERACTIVE_LIMITS.buttonTitleMaxLength)
      }
      expect(LANG_PICK_LABEL[lang].length).toBeLessThanOrEqual(INTERACTIVE_LIMITS.buttonTitleMaxLength)
      expect(FOOTER[lang].length).toBeLessThanOrEqual(INTERACTIVE_LIMITS.footerMaxLength)
      for (const b of BIZ_IDS) expect(BIZ_LABELS[b][lang].length, BIZ_LABELS[b][lang]).toBeLessThanOrEqual(INTERACTIVE_LIMITS.listRowTitleMaxLength)
      for (const f of FAQ_IDS) expect(FAQ_LABELS[f][lang].length, FAQ_LABELS[f][lang]).toBeLessThanOrEqual(INTERACTIVE_LIMITS.listRowTitleMaxLength)
      expect(offerMessage(KAKA_KNOWLEDGE, lang).length).toBeLessThanOrEqual(4096)
      for (const f of FAQ_IDS) {
        if (f !== 'human') expect(checkReply(faqAnswer(f, KAKA_KNOWLEDGE, lang)).ok, `${lang} ${f}`).toBe(true)
      }
    }
  })

  it('produces only valid interactive payloads on a full journey in every language', async () => {
    for (const lang of KAKA_LANGS) {
      const { turns } = await run([
        say('Hi'),
        tap(`k1:lang:${lang}`),
        tap('k1:biz:food'),
        tap('k1:go:demo'),
        tap('k1:go:offer'),
        tap('k1:go:ask'),
        tap('k1:faq:safety'),
        tap('k1:go:call'),
        say('Asha'),
        say('Mumbai'),
        tap('k1:consent:yes'),
        tap('k1:slot:morning'),
      ])
      for (const r of turns) {
        for (const m of r.messages) {
          if (m.kind === 'text') {
            expect(m.body.length).toBeLessThanOrEqual(4096)
            continue
          }
          const payload =
            m.kind === 'buttons'
              ? { kind: 'buttons', body: m.body, buttons: m.buttons, footer: m.footer }
              : { kind: 'list', body: m.body, button_label: m.buttonLabel, sections: [{ rows: m.rows }], footer: m.footer }
          expect(validateInteractivePayload(payload), `${lang}: ${m.body.slice(0, 40)}`).toEqual({ ok: true })
        }
      }
    }
  })
})

import { describe, expect, it } from 'vitest'
import {
  checkReply,
  isSensitiveTopic,
  isStartCommand,
  isStopCommand,
  wantsHuman,
} from './guardrails'
import { detectLanguage } from './language'
import { kakaAllowsSender, kakaHandlesAccount, kakaMode } from './mode'
import { buildKakaSystemPrompt, KAKA_UNSURE } from './system-prompt'
import { KAKA_KNOWLEDGE, allowedRupeeAmounts } from './knowledge'

describe('checkReply', () => {
  it('passes prices that are in the knowledge config', () => {
    expect(checkReply('Dukaan plan ₹499 mahina, ya ₹5,988 saal.').ok).toBe(true)
    expect(checkReply('Dukaan plan ₹4,990 saal.').ok).toBe(false)
    expect(checkReply('Badi Dukaan is Rs. 999 a month').ok).toBe(true)
  })

  it('blocks "+ GST" while FolloUp charges no GST, and allows it once GST is charged', () => {
    const noGst = { ...KAKA_KNOWLEDGE, pricing: { ...KAKA_KNOWLEDGE.pricing, gstChargedNow: false } }
    const withGst = { ...KAKA_KNOWLEDGE, pricing: { ...KAKA_KNOWLEDGE.pricing, gstChargedNow: true } }
    for (const t of ['Dukaan ₹499 + GST a month.', 'Dukaan is ₹499 plus GST.', 'GST is extra.', 'Daam ₹499, GST alag.']) {
      expect(checkReply(t, noGst).ok, t).toBe(false)
    }
    expect(checkReply('Dukaan ₹499 per month, GST not charged currently.', noGst).ok).toBe(true)
    expect(checkReply('Dukaan ₹499 + GST a month.', withGst).ok).toBe(true)
  })

  it('blocks any amount that is not in the config', () => {
    expect(checkReply('Sirf ₹299 mein!').ok).toBe(false)
    expect(checkReply('It costs 1500 rupees').ok).toBe(false)
    expect(checkReply('Setup fee Rs 2,000').ok).toBe(false)
  })

  it('blocks discounts while no offer is configured', () => {
    expect(checkReply('Aaj 20% off hai').ok).toBe(false)
    expect(checkReply('Use coupon DIWALI').ok).toBe(false)
  })

  it('blocks a never-banned promise', () => {
    expect(checkReply('Aapka number kabhi ban nahi hoga, guarantee').ok).toBe(false)
    expect(checkReply('100% safe, never banned').ok).toBe(false)
  })
})

describe('commands', () => {
  it('reads short stop and start messages only', () => {
    expect(isStopCommand('STOP')).toBe(true)
    expect(isStopCommand('stop.')).toBe(true)
    expect(isStopCommand('Band karo')).toBe(true)
    expect(isStopCommand('please stop sending me the offers every day thank you')).toBe(false)
    expect(isStartCommand('START')).toBe(true)
    expect(isStartCommand('सुरू')).toBe(true)
  })

  it('spots a request for a person in four languages', () => {
    expect(wantsHuman('talk to human')).toBe(true)
    expect(wantsHuman('mujhe insaan se baat karni hai')).toBe(true)
    expect(wantsHuman('किसी इंसान से बात कराओ')).toBe(true)
    expect(wantsHuman('माणूस हवा')).toBe(true)
    expect(wantsHuman('price kitna hai')).toBe(false)
  })

  it('treats GST filing as tax advice but GST invoices as a feature question', () => {
    expect(isSensitiveTopic('gst return kaise bharu')).toBe(true)
    expect(isSensitiveTopic('income tax bachana hai')).toBe(true)
    expect(isSensitiveTopic('kya GST invoice banta hai?')).toBe(false)
  })
})

describe('detectLanguage', () => {
  it('tells the four languages apart and leaves short text alone', () => {
    expect(detectLanguage('What does FolloUp do for my shop?')).toBe('en')
    expect(detectLanguage('आपका प्लान कितना है?')).toBe('hi')
    expect(detectLanguage('तुमचा प्लॅन किती आहे?')).toBe('mr')
    expect(detectLanguage('bhai ye kitna ka hai')).toBe('hl')
    expect(detectLanguage('ok')).toBeNull()
    expect(detectLanguage('1')).toBeNull()
  })
})

describe('mode', () => {
  it('is off unless both env values are set', () => {
    expect(kakaMode({})).toBe('off')
    expect(kakaHandlesAccount('acc', { KAKA_MODE: 'mock' })).toBe(false)
    expect(kakaHandlesAccount('acc', { KAKA_ACCOUNT_ID: 'acc' })).toBe(false)
    expect(kakaHandlesAccount('acc', { KAKA_MODE: 'mock', KAKA_ACCOUNT_ID: 'acc' })).toBe(true)
    expect(kakaHandlesAccount('other', { KAKA_MODE: 'live', KAKA_ACCOUNT_ID: 'acc' })).toBe(false)
    expect(kakaMode({ KAKA_MODE: 'yes' })).toBe('off')
  })

  it('answers only test numbers when they are set', () => {
    const env = { KAKA_TEST_NUMBERS: '919876543210, 919000000001' }
    expect(kakaAllowsSender('919876543210', env)).toBe(true)
    expect(kakaAllowsSender('+91 98765 43210', env)).toBe(true)
    expect(kakaAllowsSender('919111111111', env)).toBe(false)
    expect(kakaAllowsSender(null, env)).toBe(false)
    expect(kakaAllowsSender('919111111111', {})).toBe(true)
  })
})

describe('system prompt', () => {
  it('carries every price, the unsure marker and the guardrails', () => {
    const p = buildKakaSystemPrompt('hl')
    for (const n of allowedRupeeAmounts(KAKA_KNOWLEDGE)) {
      expect(p).toContain(`₹${n.toLocaleString('en-IN')}`)
    }
    expect(p).toContain(KAKA_UNSURE)
    expect(p).toMatch(/Hinglish/)
    expect(p).toMatch(/Never invent/)
    expect(p).toMatch(/legal, tax/)
    expect(p).toMatch(/None\. There is no discount/)
    expect(p).toMatch(/NOT CONFIRMED/)
  })
})

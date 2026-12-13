import { describe, expect, it } from 'vitest'
import {
  DEFAULT_HOLDING_REPLIES,
  HOLDING_REPLY_WINDOW_MS,
  holdingLanguage,
  holdingReplyThrottled,
  pickHoldingReply,
} from './handoff-reply'
import { HANDOFF_SENTINEL, buildSystemPrompt } from './defaults'

describe('holding reply', () => {
  it('defaults to English', () => {
    expect(pickHoldingReply({ custom: null })).toBe(DEFAULT_HOLDING_REPLIES.English)
    expect(pickHoldingReply({ custom: '   ' })).toBe(DEFAULT_HOLDING_REPLIES.English)
  })
  it('prefers the account wording', () => {
    expect(pickHoldingReply({ custom: ' Wait please ', contactLanguage: 'Hindi' })).toBe('Wait please')
  })
  it("follows the contact's language, and Devanagari text wins", () => {
    expect(holdingLanguage('Hinglish', 'hello')).toBe('Hinglish')
    expect(holdingLanguage('English', 'नमस्ते')).toBe('Hindi')
    expect(holdingLanguage(null, 'नमस्ते')).toBe('Hindi')
    expect(holdingLanguage(undefined, 'hey')).toBe('English')
  })
  it('throttles to once per 30 minutes', () => {
    const now = Date.now()
    expect(holdingReplyThrottled(null, now)).toBe(false)
    expect(holdingReplyThrottled(new Date(now - 5 * 60_000).toISOString(), now)).toBe(true)
    expect(holdingReplyThrottled(new Date(now - HOLDING_REPLY_WINDOW_MS - 1000).toISOString(), now)).toBe(false)
  })
})

describe('auto-reply prompt', () => {
  const prompt = buildSystemPrompt({ userPrompt: null, mode: 'auto_reply' })
  it('answers greetings and small talk', () => {
    expect(prompt).toMatch(/ALWAYS answer greetings and small talk/)
  })
  it('hands off only for a human request, upset customers or missing facts', () => {
    expect(prompt).toContain(HANDOFF_SENTINEL)
    expect(prompt).toMatch(/ONLY when the customer explicitly asks for a human, is upset or complaining/)
    expect(prompt).toMatch(/Do not hand off just because/)
  })
  it('does not teach handoff in draft mode', () => {
    expect(buildSystemPrompt({ userPrompt: null, mode: 'draft' })).not.toContain(HANDOFF_SENTINEL)
  })
})

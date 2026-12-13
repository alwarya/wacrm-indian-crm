import { describe, expect, it } from 'vitest'
import { HANDOFF_SENTINEL, buildSystemPrompt } from './defaults'

describe('buildSystemPrompt', () => {
  it('tells the auto-reply bot to hand invoice requests to a human', () => {
    const prompt = buildSystemPrompt({ userPrompt: null, mode: 'auto_reply' })
    expect(prompt).toMatch(/invoice, bill, GST bill, quotation or proforma/)
    expect(prompt).toContain(`reply with exactly ${HANDOFF_SENTINEL} so the team can send a proper invoice`)
  })

  it('explains voice-note and image labels in both modes', () => {
    for (const mode of ['draft', 'auto_reply'] as const) {
      const prompt = buildSystemPrompt({ userPrompt: null, mode })
      expect(prompt).toContain('[Voice note]')
      expect(prompt).toContain('[Image — could not be viewed]')
    }
  })
})

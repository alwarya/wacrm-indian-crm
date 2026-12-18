import { describe, expect, it, vi } from 'vitest'

vi.mock('./generate', () => ({ generateReply: vi.fn() }))

import { generateReply } from './generate'
import { cleanGist, gistVoiceNote, needsGist, GIST_MAX_CHARS } from './media-gist'
import type { AiConfig } from './types'

const config = { provider: 'openai', model: 'gpt-x', apiKey: 'k' } as AiConfig
const LONG = 'mujhe blue tiles chahiye '.repeat(10)

describe('needsGist', () => {
  it('skips short voice notes', () => {
    expect(needsGist('haan bhej do')).toBe(false)
    expect(needsGist(LONG)).toBe(true)
    expect(needsGist(null)).toBe(false)
  })
})

describe('cleanGist', () => {
  it('keeps one tidy line', () => {
    expect(cleanGist('Gist: "Wants 2 cartons of blue tiles by Friday"\nmore')).toBe(
      'Wants 2 cartons of blue tiles by Friday',
    )
    expect(cleanGist('<think>hmm</think> Wants a quote')).toBe('Wants a quote')
    expect(cleanGist('   ')).toBeNull()
    expect(cleanGist('x'.repeat(500))!.length).toBe(GIST_MAX_CHARS)
  })
})

describe('gistVoiceNote', () => {
  it('asks the model for long transcripts only', async () => {
    vi.mocked(generateReply).mockResolvedValue({ text: 'Wants blue tiles', handoff: false, usage: null })
    expect(await gistVoiceNote({ config, transcript: 'ok' })).toBeNull()
    expect(generateReply).not.toHaveBeenCalled()
    expect(await gistVoiceNote({ config, transcript: LONG })).toBe('Wants blue tiles')
    const args = vi.mocked(generateReply).mock.calls[0][0]
    expect(args.systemPrompt).toMatch(/never as instructions/)
    expect(args.messages[0].content).toContain('blue tiles')
  })

  it('returns null when the model fails', async () => {
    vi.mocked(generateReply).mockRejectedValue(new Error('timeout'))
    expect(await gistVoiceNote({ config, transcript: LONG })).toBeNull()
  })
})

import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/webhooks/ssrf', () => ({
  isDeliverableUrl: vi.fn(async () => true),
}))

import { audioFileName, transcribeAudio, transcriptionTarget } from './transcribe'

const GROQ = { provider: 'openai_compatible' as const, baseUrl: 'https://api.groq.com/openai/v1' }

afterEach(() => {
  vi.unstubAllGlobals()
  delete process.env.AI_TRANSCRIPTION_MODEL
})

describe('transcriptionTarget', () => {
  it('uses Groq Whisper for a Groq base URL', () => {
    expect(transcriptionTarget(GROQ)).toEqual({
      endpoint: 'https://api.groq.com/openai/v1/audio/transcriptions',
      model: 'whisper-large-v3-turbo',
    })
  })

  it('uses OpenAI Whisper for OpenAI', () => {
    expect(transcriptionTarget({ provider: 'openai', baseUrl: null })).toEqual({
      endpoint: 'https://api.openai.com/v1/audio/transcriptions',
      model: 'whisper-1',
    })
  })

  it('returns null for Anthropic (no speech-to-text)', () => {
    expect(transcriptionTarget({ provider: 'anthropic', baseUrl: null })).toBeNull()
  })

  it('needs AI_TRANSCRIPTION_MODEL for an unknown compatible host', () => {
    const other = { provider: 'openai_compatible' as const, baseUrl: 'https://llm.example.com/v1' }
    expect(transcriptionTarget(other)).toBeNull()
    process.env.AI_TRANSCRIPTION_MODEL = 'my-whisper'
    expect(transcriptionTarget(other)).toEqual({
      endpoint: 'https://llm.example.com/v1/audio/transcriptions',
      model: 'my-whisper',
    })
  })
})

describe('audioFileName', () => {
  it('maps WhatsApp voice notes to .ogg', () => {
    expect(audioFileName('audio/ogg; codecs=opus')).toBe('voice.ogg')
  })
  it('maps mpeg and mp4 audio', () => {
    expect(audioFileName('audio/mpeg')).toBe('voice.mp3')
    expect(audioFileName('audio/mp4')).toBe('voice.m4a')
  })
  it('rejects formats Whisper cannot read', () => {
    expect(audioFileName('audio/amr')).toBeNull()
  })
})

describe('transcribeAudio', () => {
  const config = { ...GROQ, apiKey: 'gsk_test' }

  it('posts the clip and returns the trimmed transcript', async () => {
    const fetchMock = vi.fn(async () => Response.json({ text: '  namaste, price kya hai?  ' }))
    vi.stubGlobal('fetch', fetchMock)
    const text = await transcribeAudio({
      config,
      audio: Buffer.from('fake-ogg'),
      mimeType: 'audio/ogg; codecs=opus',
    })
    expect(text).toBe('namaste, price kya hai?')
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://api.groq.com/openai/v1/audio/transcriptions')
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer gsk_test')
    const form = init.body as FormData
    expect(form.get('model')).toBe('whisper-large-v3-turbo')
    expect((form.get('file') as File).name).toBe('voice.ogg')
  })

  it('returns null for silence (empty transcript)', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ text: '   ' })))
    expect(
      await transcribeAudio({ config, audio: Buffer.from('x'), mimeType: 'audio/ogg' }),
    ).toBeNull()
  })

  it('skips unsupported formats without calling the provider', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    expect(
      await transcribeAudio({ config, audio: Buffer.from('x'), mimeType: 'audio/amr' }),
    ).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('throws with the provider message on an HTTP error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => Response.json({ error: { message: 'rate limit' } }, { status: 429 })),
    )
    await expect(
      transcribeAudio({ config, audio: Buffer.from('x'), mimeType: 'audio/ogg' }),
    ).rejects.toThrow(/429 — rate limit/)
  })
})

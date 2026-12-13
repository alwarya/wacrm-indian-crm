import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/webhooks/ssrf', () => ({
  isDeliverableUrl: vi.fn(async () => true),
}))

import { describeImage, stripThinking, supportedImageType, visionTarget } from './vision'

const GROQ = {
  provider: 'openai_compatible' as const,
  baseUrl: 'https://api.groq.com/openai/v1',
  model: 'openai/gpt-oss-120b',
}

afterEach(() => {
  vi.unstubAllGlobals()
  delete process.env.AI_VISION_MODEL
})

describe('visionTarget', () => {
  it('uses a Groq vision model for a Groq base URL, not the text-only reply model', () => {
    expect(visionTarget(GROQ)).toEqual({
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      model: 'qwen/qwen3.8-27b',
    })
  })

  it('lets AI_VISION_MODEL override the model', () => {
    process.env.AI_VISION_MODEL = 'some/other-vision-model'
    expect(visionTarget(GROQ)?.model).toBe('some/other-vision-model')
  })

  it("uses the account's own model on OpenAI", () => {
    expect(
      visionTarget({ provider: 'openai', baseUrl: null, model: 'gpt-5.4-mini' }),
    ).toEqual({ endpoint: 'https://api.openai.com/v1/chat/completions', model: 'gpt-5.4-mini' })
  })

  it('returns null for Anthropic and for unknown compatible hosts', () => {
    expect(visionTarget({ provider: 'anthropic', baseUrl: null, model: 'x' })).toBeNull()
    expect(
      visionTarget({ provider: 'openai_compatible', baseUrl: 'https://llm.example.com/v1', model: 'x' }),
    ).toBeNull()
  })
})

describe('supportedImageType', () => {
  it('accepts common photo formats', () => {
    expect(supportedImageType('image/jpeg')).toBe('image/jpeg')
    expect(supportedImageType('image/png; charset=binary')).toBe('image/png')
  })
  it('rejects other formats', () => {
    expect(supportedImageType('image/heic')).toBeNull()
  })
})

describe('stripThinking', () => {
  it('removes a reasoning block', () => {
    expect(stripThinking('<think>hmm</think>\nA blue mug.')).toBe('A blue mug.')
  })
  it('removes an unterminated reasoning block', () => {
    expect(stripThinking('<think>still thinking')).toBe('')
  })
})

describe('describeImage', () => {
  const config = { ...GROQ, apiKey: 'gsk_test' }

  it('sends the image as a base64 data URL and returns the description', async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ choices: [{ message: { content: ' A red kurta with a Rs 899 tag. ' } }] }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const text = await describeImage({ config, image: Buffer.from('img'), mimeType: 'image/jpeg' })
    expect(text).toBe('A red kurta with a Rs 899 tag.')
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions')
    const body = JSON.parse(init.body as string)
    expect(body.model).toBe('qwen/qwen3.8-27b')
    expect(body.messages[0].content[1].image_url.url).toBe(
      `data:image/jpeg;base64,${Buffer.from('img').toString('base64')}`,
    )
  })

  it('skips unsupported formats without calling the provider', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    expect(
      await describeImage({ config, image: Buffer.from('x'), mimeType: 'image/heic' }),
    ).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('throws with the model and provider message on an HTTP error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        Response.json({ error: { message: 'model not found' } }, { status: 404 }),
      ),
    )
    await expect(
      describeImage({ config, image: Buffer.from('x'), mimeType: 'image/png' }),
    ).rejects.toThrow(/qwen\/qwen3\.8-27b.*404 — model not found/)
  })
})

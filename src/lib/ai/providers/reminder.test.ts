import { afterEach, describe, expect, it, vi } from 'vitest'
import { generateOpenAiCompatible } from './openai-compatible'
import { generateOpenAi } from './openai'
import { generateAnthropic } from './anthropic'

const ok = (body: unknown) =>
  new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } })

const BASE = {
  apiKey: 'k',
  model: 'llama3.2',
  systemPrompt: 'sys',
  messages: [
    { role: 'user' as const, content: 'what do you sell?' },
    { role: 'assistant' as const, content: 'We are a boutique.' },
    { role: 'user' as const, content: 'list products' },
  ],
  timeoutMs: 1000,
  reminder: 'Reminder: use the catalogue.',
}

afterEach(() => {
  vi.unstubAllGlobals()
  delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
})

const bodyOf = (call: unknown[]) => JSON.parse((call[1] as RequestInit).body as string)

describe('trailing reminder', () => {
  it('OpenAI-compatible: sends it as the last message, after the conversation', async () => {
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    const fetchMock = vi.fn().mockResolvedValue(ok({ choices: [{ message: { content: 'Watches' } }] }))
    vi.stubGlobal('fetch', fetchMock)
    await generateOpenAiCompatible({ ...BASE, baseUrl: 'http://127.0.0.1:11434/v1' })
    const msgs = bodyOf(fetchMock.mock.calls[0]).messages
    expect(msgs[0]).toEqual({ role: 'system', content: 'sys' })
    expect(msgs.at(-1)).toEqual({ role: 'system', content: 'Reminder: use the catalogue.' })
    expect(msgs.at(-2)).toEqual({ role: 'user', content: 'list products' })
  })

  it('OpenAI-compatible: retries without it if the server rejects it with 400', async () => {
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: { message: 'system must be first' } }), { status: 400 }))
      .mockResolvedValueOnce(ok({ choices: [{ message: { content: 'Watches' } }] }))
    vi.stubGlobal('fetch', fetchMock)
    const r = await generateOpenAiCompatible({ ...BASE, baseUrl: 'http://127.0.0.1:11434/v1' })
    expect(r.text).toBe('Watches')
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(bodyOf(fetchMock.mock.calls[1]).messages.at(-1)).toEqual({ role: 'user', content: 'list products' })
  })

  it('OpenAI-compatible: a 400 without a reminder is still an error', async () => {
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 400 }))
    vi.stubGlobal('fetch', fetchMock)
    await expect(
      generateOpenAiCompatible({ ...BASE, reminder: null, baseUrl: 'http://127.0.0.1:11434/v1' }),
    ).rejects.toMatchObject({ code: 'provider_error' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('OpenAI: sends it as the last message', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({ choices: [{ message: { content: 'x' } }] }))
    vi.stubGlobal('fetch', fetchMock)
    await generateOpenAi(BASE)
    expect(bodyOf(fetchMock.mock.calls[0]).messages.at(-1)).toEqual({
      role: 'system',
      content: 'Reminder: use the catalogue.',
    })
  })

  it('Anthropic: appends it to the single system prompt', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({ content: [{ type: 'text', text: 'x' }] }))
    vi.stubGlobal('fetch', fetchMock)
    await generateAnthropic(BASE)
    const body = bodyOf(fetchMock.mock.calls[0])
    expect(body.system).toBe('sys\n\nReminder: use the catalogue.')
    expect(body.messages.at(-1)).toEqual({ role: 'user', content: 'list products' })
  })
})

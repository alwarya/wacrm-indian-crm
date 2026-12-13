import { describe, expect, it, vi } from 'vitest'
import { generateOpenAiCompatible, normalizeOpenAiCompatibleBaseUrl } from './openai-compatible'

describe('normalizeOpenAiCompatibleBaseUrl', () => {
  it('appends /chat/completions to a base URL', () => {
    expect(normalizeOpenAiCompatibleBaseUrl('https://8.8.8.8/v1')).toBe(
      'https://8.8.8.8/v1/chat/completions',
    )
  })

  it('does not duplicate an existing endpoint path', () => {
    expect(
      normalizeOpenAiCompatibleBaseUrl('https://8.8.8.8/v1/chat/completions'),
    ).toBe('https://8.8.8.8/v1/chat/completions')
  })

  it('accepts http for explicitly allow-listed self-hosted servers', () => {
    const previous = process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    try {
      expect(normalizeOpenAiCompatibleBaseUrl('http://127.0.0.1:11434/v1')).toBe(
        'http://127.0.0.1:11434/v1/chat/completions',
      )
    } finally {
      if (previous === undefined) delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
      else process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = previous
    }
  })

  it('rejects plain http for a host that is not allow-listed', () => {
    const previous = process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    try {
      expect(() => normalizeOpenAiCompatibleBaseUrl('http://8.8.8.8/v1')).toThrow(
        /must use https:\/\//,
      )
      expect(() => normalizeOpenAiCompatibleBaseUrl('http://api.groq.com/openai/v1')).toThrow(
        /must use https:\/\//,
      )
      expect(() => normalizeOpenAiCompatibleBaseUrl('http://127.0.0.2:11434/v1')).toThrow(
        /must use https:\/\//,
      )
      expect(normalizeOpenAiCompatibleBaseUrl('https://api.groq.com/openai/v1')).toBe(
        'https://api.groq.com/openai/v1/chat/completions',
      )
    } finally {
      if (previous === undefined) delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
      else process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = previous
    }
  })

  it('rejects plain http when no allow-list is configured', () => {
    const previous = process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    try {
      expect(() => normalizeOpenAiCompatibleBaseUrl('http://127.0.0.1:11434/v1')).toThrow(
        /must use https:\/\//,
      )
    } finally {
      if (previous === undefined) delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
      else process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = previous
    }
  })

  it('rejects credentials, query strings, fragments, and unsupported protocols', () => {
    expect(() => normalizeOpenAiCompatibleBaseUrl('https://user:pass@8.8.8.8/v1')).toThrow(
      /embedded credentials/,
    )
    expect(() => normalizeOpenAiCompatibleBaseUrl('https://8.8.8.8/v1?x=1')).toThrow(
      /query string or fragment/,
    )
    expect(() => normalizeOpenAiCompatibleBaseUrl('https://8.8.8.8/v1#x')).toThrow(
      /query string or fragment/,
    )
    expect(() => normalizeOpenAiCompatibleBaseUrl('ftp://8.8.8.8/v1')).toThrow(
      /http:\/\/ or https:\/\//,
    )
  })
})

describe('generateOpenAiCompatible', () => {
  it('blocks private addresses by default', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const previous = process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    try {
      await expect(
        generateOpenAiCompatible({
          apiKey: 'test-key',
          model: 'llama3.2',
          systemPrompt: 'sys',
          messages: [{ role: 'user', content: 'Hi' }],
          timeoutMs: 1000,
          baseUrl: 'https://127.0.0.1:11434/v1',
        }),
      ).rejects.toMatchObject({ code: 'blocked_url', status: 400 })
      expect(fetchMock).not.toHaveBeenCalled()
    } finally {
      if (previous === undefined) delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
      else process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = previous
    }
  })

  it('allows a private address only when the operator explicitly allow-lists it', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [{ message: { content: 'Local reply' } }],
          usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )
    vi.stubGlobal('fetch', fetchMock)

    const previous = process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    try {
      const result = await generateOpenAiCompatible({
        apiKey: 'test-key',
        model: 'llama3.2',
        systemPrompt: 'sys',
        messages: [{ role: 'user', content: 'Hi' }],
        timeoutMs: 1000,
        baseUrl: 'http://127.0.0.1:11434/v1',
      })
      expect(result).toEqual({
        text: 'Local reply',
        usage: { promptTokens: 3, completionTokens: 2, totalTokens: 5 },
      })
      expect(fetchMock).toHaveBeenCalledOnce()
    } finally {
      if (previous === undefined) delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
      else process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = previous
    }
  })

  it('uses manual redirects', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 302 }))
    vi.stubGlobal('fetch', fetchMock)

    await expect(
      generateOpenAiCompatible({
        apiKey: 'test-key',
        model: 'llama3.2',
        systemPrompt: 'sys',
        messages: [{ role: 'user', content: 'Hi' }],
        timeoutMs: 1000,
        baseUrl: 'https://8.8.8.8/v1',
      }),
    ).rejects.toMatchObject({ code: 'provider_error' })

    expect(fetchMock.mock.calls[0][1].redirect).toBe('manual')
  })
})

describe('generateOpenAiCompatible with a reasoning model', () => {
  const args = {
    apiKey: 'k',
    model: 'openai/gpt-oss-120b',
    systemPrompt: 'sys',
    messages: [{ role: 'user' as const, content: 'Hi' }],
    timeoutMs: 1000,
    baseUrl: 'http://127.0.0.1:11434/v1',
  }
  const json = (body: unknown) =>
    new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } })

  it('sends reasoning_effort low and retries with more tokens when content is empty', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(json({ choices: [{ message: { content: '' }, finish_reason: 'length' }] }))
      .mockResolvedValueOnce(json({ choices: [{ message: { content: 'Namaste!' }, finish_reason: 'stop' }] }))
    vi.stubGlobal('fetch', fetchMock)
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    try {
      const result = await generateOpenAiCompatible(args)
      expect(result.text).toBe('Namaste!')
      expect(fetchMock).toHaveBeenCalledTimes(2)
      const first = JSON.parse(fetchMock.mock.calls[0][1].body)
      const second = JSON.parse(fetchMock.mock.calls[1][1].body)
      expect(first.reasoning_effort).toBe('low')
      expect(second.max_tokens).toBeGreaterThan(first.max_tokens)
    } finally {
      delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    }
  })

  it('does not send reasoning_effort for other models', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ choices: [{ message: { content: 'ok' } }] }))
    vi.stubGlobal('fetch', fetchMock)
    process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS = '127.0.0.1'
    try {
      await generateOpenAiCompatible({ ...args, model: 'llama3.2' })
      expect(JSON.parse(fetchMock.mock.calls[0][1].body).reasoning_effort).toBeUndefined()
    } finally {
      delete process.env.AI_PROVIDER_ALLOWED_PRIVATE_HOSTS
    }
  })
})

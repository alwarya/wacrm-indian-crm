import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'

vi.mock('./generate', () => ({ generateReply: vi.fn() }))
vi.mock('./admin-client', () => ({ supabaseAdmin: vi.fn() }))
vi.mock('./config', () => ({ loadAiConfig: vi.fn() }))
vi.mock('./context', () => ({ buildConversationContext: vi.fn() }))

import { generateReply } from './generate'
import { loadAiConfig } from './config'
import { buildConversationContext } from './context'
import {
  HANDOVER_PROMPT,
  normalizeHandoverSummary,
  parseHandoverSummary,
  writeHandoverSummary,
} from './handover-summary'
import type { AiConfig, ChatMessage } from './types'

const config = { provider: 'openai', model: 'gpt-x', apiKey: 'k' } as AiConfig
const chat: ChatMessage[] = [
  { role: 'user', content: 'Blue tiles 60x60 ka rate?' },
  { role: 'assistant', content: '₹45 per sq ft' },
  { role: 'user', content: '200 sq ft chahiye, delivery Wakad' },
]

function fakeDb(error: { message: string } | null = null) {
  const updates: unknown[] = []
  const db = {
    from: () => ({
      update: (payload: unknown) => {
        updates.push(payload)
        const chain = { eq: () => chain, then: (r: (v: unknown) => unknown) => r({ error }) }
        return chain
      },
    }),
  }
  return { db: db as unknown as SupabaseClient, updates }
}

describe('parseHandoverSummary / normalizeHandoverSummary', () => {
  it('keeps the three labelled lines in order, tolerating bullets and bold', () => {
    const raw =
      '- **Missing:** delivery date\n* Wants: 200 sq ft blue tiles to Wakad\n1. Tried: quoted ₹45/sq ft\nThanks!'
    expect(normalizeHandoverSummary(raw)).toBe(
      'Wants: 200 sq ft blue tiles to Wakad\nTried: quoted ₹45/sq ft\nMissing: delivery date',
    )
    expect(parseHandoverSummary('Wants: x\nWants: y').map((l) => l.text)).toEqual(['x'])
  })

  it('rejects a reply without "Wants"', () => {
    expect(normalizeHandoverSummary('Sure, here is a summary of the chat.')).toBeNull()
    expect(parseHandoverSummary(null)).toEqual([])
  })
})

describe('writeHandoverSummary', () => {
  it('summarises the chat and stores it on the conversation', async () => {
    vi.mocked(generateReply).mockResolvedValue({
      text: 'Wants: 200 sq ft blue tiles, Wakad\nTried: ₹45/sq ft quoted\nMissing: delivery date',
      handoff: false,
      usage: null,
    })
    const { db, updates } = fakeDb()
    const out = await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1', config, messages: chat })
    expect(out).toContain('Wants: 200 sq ft blue tiles')
    expect(updates[0]).toMatchObject({ handover_summary: out })
    const args = vi.mocked(generateReply).mock.calls[0][0]
    expect(args.systemPrompt).toBe(HANDOVER_PROMPT)
    expect(args.messages[0].content).toContain('Customer: 200 sq ft chahiye')
  })

  it('loads config and chat when not given', async () => {
    vi.mocked(loadAiConfig).mockResolvedValue(config)
    vi.mocked(buildConversationContext).mockResolvedValue(chat)
    vi.mocked(generateReply).mockResolvedValue({ text: 'Wants: tiles', handoff: false, usage: null })
    const { db } = fakeDb()
    expect(await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1' })).toBe('Wants: tiles')
  })

  it('does nothing without AI, without customer messages, or on failure', async () => {
    const { db, updates } = fakeDb()
    vi.mocked(loadAiConfig).mockResolvedValue(null)
    expect(await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1' })).toBeNull()
    expect(
      await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1', config, messages: [] }),
    ).toBeNull()
    vi.mocked(generateReply).mockRejectedValue(new Error('timeout'))
    expect(
      await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1', config, messages: chat }),
    ).toBeNull()
    expect(updates).toHaveLength(0)
  })

  it('returns null when the column is missing', async () => {
    vi.mocked(generateReply).mockResolvedValue({ text: 'Wants: tiles', handoff: false, usage: null })
    const { db } = fakeDb({ message: 'column "handover_summary" does not exist' })
    expect(
      await writeHandoverSummary({ db, accountId: 'a1', conversationId: 'c1', config, messages: chat }),
    ).toBeNull()
  })
})

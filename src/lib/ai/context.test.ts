import { describe, it, expect } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { buildConversationContext } from './context'

/** Minimal fake matching the query chain in buildConversationContext:
 *  from().select().eq().in().order().limit() → { data, error }. */
function fakeDb(rows: unknown[]): SupabaseClient {
  const chain = {
    from: () => chain,
    select: () => chain,
    eq: () => chain,
    in: () => chain,
    order: () => chain,
    limit: () => Promise.resolve({ data: rows, error: null }),
  }
  return chain as unknown as SupabaseClient
}

describe('buildConversationContext', () => {
  it('maps sender_type to role and returns chronological order', async () => {
    // DB returns newest-first (created_at DESC); the fn reverses it.
    const rows = [
      { sender_type: 'customer', content_text: 'third' },
      { sender_type: 'agent', content_text: 'second' },
      { sender_type: 'customer', content_text: 'first' },
    ]
    const out = await buildConversationContext(fakeDb(rows), 'conv-1')
    expect(out).toEqual([
      { role: 'user', content: 'first' },
      { role: 'assistant', content: 'second' },
      { role: 'user', content: 'third' },
    ])
  })

  it('treats bot messages as assistant', async () => {
    const out = await buildConversationContext(
      fakeDb([{ sender_type: 'bot', content_text: 'auto reply' }]),
      'conv-1',
    )
    expect(out).toEqual([{ role: 'assistant', content: 'auto reply' }])
  })

  it('drops empty / whitespace-only messages', async () => {
    const out = await buildConversationContext(
      fakeDb([
        { sender_type: 'customer', content_text: '   ' },
        { sender_type: 'customer', content_text: null },
        { sender_type: 'customer', content_text: 'real' },
      ]),
      'conv-1',
    )
    expect(out).toEqual([{ role: 'user', content: 'real' }])
  })

  it('includes transcribed voice notes, labelled', async () => {
    const out = await buildConversationContext(
      fakeDb([
        { sender_type: 'customer', content_type: 'audio', content_text: 'kitne ka hai?' },
        { sender_type: 'customer', content_type: 'audio', content_text: null },
        { sender_type: 'customer', content_type: 'text', content_text: 'hello' },
      ]),
      'conv-1',
    )
    expect(out).toEqual([
      { role: 'user', content: 'hello' },
      { role: 'user', content: '[Voice note] kitne ka hai?' },
    ])
  })

  it('includes described images with their caption', async () => {
    const out = await buildConversationContext(
      fakeDb([
        {
          sender_type: 'customer',
          content_type: 'image',
          content_text: 'is this in stock?',
          media_type: 'image/jpeg',
          ai_media_description: 'A red cotton kurta, size M, price tag Rs 899.',
        },
      ]),
      'conv-1',
    )
    expect(out).toEqual([
      {
        role: 'user',
        content: '[Image] A red cotton kurta, size M, price tag Rs 899.\nCaption: is this in stock?',
      },
    ])
  })

  it('marks an undescribed photo as not viewable, and skips stickers', async () => {
    const out = await buildConversationContext(
      fakeDb([
        { sender_type: 'customer', content_type: 'image', content_text: null, media_type: 'image/webp' },
        { sender_type: 'customer', content_type: 'image', content_text: null, media_type: 'image/jpeg' },
      ]),
      'conv-1',
    )
    expect(out).toEqual([{ role: 'user', content: '[Image — could not be viewed]' }])
  })

  it('falls back to reading without descriptions when the column is missing', async () => {
    let calls = 0
    const chain = {
      from: () => chain,
      select: () => chain,
      eq: () => chain,
      in: () => chain,
      order: () => chain,
      limit: () => {
        calls += 1
        return Promise.resolve(
          calls === 1
            ? { data: null, error: { message: 'column messages.ai_media_description does not exist' } }
            : { data: [{ sender_type: 'customer', content_type: 'text', content_text: 'hi' }], error: null },
        )
      },
    }
    const out = await buildConversationContext(chain as unknown as SupabaseClient, 'conv-1')
    expect(out).toEqual([{ role: 'user', content: 'hi' }])
    expect(calls).toBe(2)
  })
})

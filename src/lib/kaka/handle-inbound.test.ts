import { beforeEach, describe, expect, it, vi } from 'vitest'

const sends = vi.hoisted(() => ({
  text: vi.fn(async () => ({ whatsapp_message_id: 'wamid.t' })),
  buttons: vi.fn(async () => ({ whatsapp_message_id: 'wamid.b' })),
  list: vi.fn(async () => ({ whatsapp_message_id: 'wamid.l' })),
}))

vi.mock('@/lib/flows/meta-send', () => ({
  engineSendText: sends.text,
  engineSendInteractiveButtons: sends.buttons,
  engineSendInteractiveList: sends.list,
}))
vi.mock('@/lib/ai/admin-client', () => ({
  supabaseAdmin: () => {
    throw new Error('tests pass their own db')
  },
}))
vi.mock('@/lib/ai/config', () => ({ loadAiConfig: async () => null }))

import { handleKakaInbound } from './handle-inbound'

type Row = Record<string, unknown>

/** Just enough of the Supabase client for the Kakaji handler. */
function fakeDb() {
  const sessions = new Map<string, Row>()
  const ops: Array<{ table: string; op: string; values?: Row }> = []
  const builder = (table: string) => {
    const filters: Record<string, unknown> = {}
    let pending: { op: string; values?: Row } | null = null
    const api = {
      select: () => api,
      eq: (col: string, val: unknown) => {
        filters[col] = val
        return api
      },
      or: () => api,
      in: () => api,
      maybeSingle: async () => {
        if (table === 'kaka_sessions') {
          return { data: sessions.get(`${filters.account_id}/${filters.contact_id}`) ?? null, error: null }
        }
        return { data: null, error: null }
      },
      upsert: async (values: Row) => {
        ops.push({ table, op: 'upsert', values })
        // Like Postgres ON CONFLICT DO UPDATE: columns not sent are kept.
        const key = `${values.account_id}/${values.contact_id}`
        sessions.set(key, { ...(sessions.get(key) ?? {}), ...values })
        return { error: null }
      },
      insert: async (values: Row) => {
        ops.push({ table, op: 'insert', values })
        return { error: null }
      },
      update: (values: Row) => {
        pending = { op: 'update', values }
        ops.push({ table, ...pending })
        return api
      },
      then: (resolve: (v: unknown) => void) => resolve({ error: null }),
    }
    return api
  }
  return { db: { from: builder } as never, ops, sessions }
}

const base = {
  accountId: 'acc-folloup',
  conversationId: 'conv-1',
  contactId: 'contact-1',
  configOwnerUserId: 'user-1',
  contactPhone: '919876543210',
}

beforeEach(() => {
  sends.text.mockClear()
  sends.buttons.mockClear()
  sends.list.mockClear()
})

describe('handleKakaInbound', () => {
  it('mock mode sends nothing to WhatsApp and keeps the would-be replies', async () => {
    const { db, sessions } = fakeDb()
    const env = { KAKA_MODE: 'mock', KAKA_ACCOUNT_ID: 'acc-folloup' }
    const out = await handleKakaInbound({ ...base, input: { kind: 'text', text: 'Hi' } }, { db, env })
    expect(out).toBe('handled')
    expect(sends.text).not.toHaveBeenCalled()
    expect(sends.buttons).not.toHaveBeenCalled()
    expect(sends.list).not.toHaveBeenCalled()
    const row = sessions.get('acc-folloup/contact-1') as Row
    expect((row.state as { step: string }).step).toBe('lang')
    expect((row.mock_outbox as unknown[]).length).toBe(1)
  })

  it('saves and resumes state across messages', async () => {
    const { db, sessions } = fakeDb()
    const env = { KAKA_MODE: 'mock', KAKA_ACCOUNT_ID: 'acc-folloup' }
    await handleKakaInbound({ ...base, input: { kind: 'text', text: 'Hi' } }, { db, env })
    await handleKakaInbound({ ...base, input: { kind: 'tap', id: 'k1:lang:en' } }, { db, env })
    await handleKakaInbound({ ...base, input: { kind: 'tap', id: 'k1:biz:kirana' } }, { db, env })
    const row = sessions.get('acc-folloup/contact-1') as Row
    expect(row.step).toBe('menu')
    expect(row.language).toBe('en')
    expect((row.mock_outbox as unknown[]).length).toBe(3)
  })

  it('live mode sends through the official Cloud API senders', async () => {
    const { db } = fakeDb()
    const env = { KAKA_MODE: 'live', KAKA_ACCOUNT_ID: 'acc-folloup' }
    await handleKakaInbound({ ...base, input: { kind: 'text', text: 'Hi' } }, { db, env })
    expect(sends.list).toHaveBeenCalledTimes(1)
  })

  it('ignores senders outside KAKA_TEST_NUMBERS', async () => {
    const { db, ops } = fakeDb()
    const env = { KAKA_MODE: 'live', KAKA_ACCOUNT_ID: 'acc-folloup', KAKA_TEST_NUMBERS: '919000000001' }
    const out = await handleKakaInbound({ ...base, input: { kind: 'text', text: 'Hi' } }, { db, env })
    expect(out).toBe('skipped_sender')
    expect(ops).toHaveLength(0)
    expect(sends.list).not.toHaveBeenCalled()
  })

  it('writes a lead note and marks the contact opted out on STOP', async () => {
    const { db, ops, sessions } = fakeDb()
    const env = { KAKA_MODE: 'mock', KAKA_ACCOUNT_ID: 'acc-folloup' }
    const steps = [
      { kind: 'text', text: 'Hi' },
      { kind: 'tap', id: 'k1:lang:hl' },
      { kind: 'tap', id: 'k1:biz:kirana' },
      { kind: 'tap', id: 'k1:go:offer' },
      { kind: 'tap', id: 'k1:go:onb' },
      { kind: 'text', text: 'Ramesh' },
      { kind: 'text', text: 'Nagpur' },
      { kind: 'tap', id: 'k1:consent:yes' },
      { kind: 'text', text: 'stop' },
    ] as const
    for (const input of steps) await handleKakaInbound({ ...base, input }, { db, env })
    const note = ops.find((o) => o.table === 'contact_notes')
    expect(String(note?.values?.note_text)).toContain('Name: Ramesh')
    expect(String(note?.values?.note_text)).toContain('Agreed to follow-up: yes')
    expect(ops.some((o) => o.table === 'contacts' && o.values?.opted_in === false)).toBe(true)
    const row = sessions.get('acc-folloup/contact-1') as Row
    expect(row.mode).toBe('stopped')
    expect((row.lead as { city: string }).city).toBe('Nagpur')
  })
})

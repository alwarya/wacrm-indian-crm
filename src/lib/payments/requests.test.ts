import { describe, expect, it } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import {
  daysSince,
  groupOutstanding,
  recordPaymentRequest,
  setPaymentStatus,
  type PaymentRequestRow,
} from './requests'

const row = (over: Partial<PaymentRequestRow>): PaymentRequestRow => ({
  id: 'r',
  contact_id: 'c1',
  conversation_id: 'conv1',
  invoice_id: null,
  source: 'upi_link',
  amount: '100.00',
  note: null,
  status: 'pending',
  customer_says_paid_at: null,
  paid_at: null,
  created_at: '2026-12-10T10:00:00Z',
  ...over,
})

function captureDb() {
  const calls: { op: string; payload: Record<string, unknown> }[] = []
  const chain = {
    insert(payload: Record<string, unknown>) {
      calls.push({ op: 'insert', payload })
      return chain
    },
    update(payload: Record<string, unknown>) {
      calls.push({ op: 'update', payload })
      return chain
    },
    select: () => chain,
    eq: () => Promise.resolve({ error: null }),
    single: () => Promise.resolve({ data: { id: 'new' }, error: null }),
  }
  return { db: { from: () => chain } as unknown as SupabaseClient, calls }
}

describe('groupOutstanding', () => {
  it('adds up what each customer owes, oldest debt first', () => {
    const { groups, totalPaise } = groupOutstanding([
      row({ id: 'a', contact_id: 'c1', amount: '1500', created_at: '2026-12-12T00:00:00Z' }),
      row({ id: 'b', contact_id: 'c2', amount: 250.5, created_at: '2026-12-01T00:00:00Z' }),
      row({ id: 'c', contact_id: 'c1', amount: '500', created_at: '2026-12-05T00:00:00Z' }),
      row({ id: 'd', contact_id: 'c3', amount: '999', status: 'paid' }),
    ])
    expect(totalPaise).toBe(2250_50)
    expect(groups.map((g) => g.contactId)).toEqual(['c2', 'c1'])
    expect(groups[1].totalPaise).toBe(2000_00)
    expect(groups[1].oldestAt).toBe('2026-12-05T00:00:00Z')
    expect(groups[1].requests.map((r) => r.id)).toEqual(['c', 'a'])
  })

  it('puts customers who say they paid first, so staff can confirm', () => {
    const { groups } = groupOutstanding([
      row({ id: 'a', contact_id: 'c1', created_at: '2026-12-01T00:00:00Z' }),
      row({ id: 'b', contact_id: 'c2', customer_says_paid_at: '2026-12-16T00:00:00Z' }),
    ])
    expect(groups[0].contactId).toBe('c2')
    expect(groups[0].customerSaysPaid).toBe(true)
  })
})

describe('recordPaymentRequest', () => {
  it('records a pending payment link', async () => {
    const { db, calls } = captureDb()
    const out = await recordPaymentRequest(db, {
      accountId: 'acc',
      userId: 'u',
      contactId: 'c1',
      conversationId: 'conv',
      amount: 18500,
      note: ' Order booking ',
    })
    expect(out).toEqual({ id: 'new' })
    expect(calls[0].payload).toMatchObject({ amount: 18500, status: 'pending', note: 'Order booking', paid_at: null })
  })

  it('records a link sent as already paid with the time and who', async () => {
    const { db, calls } = captureDb()
    await recordPaymentRequest(db, {
      accountId: 'acc', userId: 'u', contactId: 'c1', conversationId: 'conv', amount: 10, alreadyPaid: true,
    })
    expect(calls[0].payload).toMatchObject({ status: 'paid', paid_by: 'u' })
    expect(calls[0].payload.paid_at).toBeTruthy()
  })

  it('refuses a zero amount without touching the database', async () => {
    const { db, calls } = captureDb()
    const out = await recordPaymentRequest(db, {
      accountId: 'acc', userId: 'u', contactId: null, conversationId: null, amount: 0,
    })
    expect(out).toHaveProperty('error')
    expect(calls).toHaveLength(0)
  })
})

describe('setPaymentStatus', () => {
  it('stamps paid time and clears it on undo', async () => {
    const { db, calls } = captureDb()
    await setPaymentStatus(db, 'r', 'paid', 'u')
    await setPaymentStatus(db, 'r', 'pending', null)
    expect(calls[0].payload).toMatchObject({ status: 'paid', paid_by: 'u' })
    expect(calls[1].payload).toEqual({ status: 'pending', paid_at: null, paid_by: null })
  })
})

describe('daysSince', () => {
  it('counts whole days', () => {
    expect(daysSince('2026-12-15T00:00:00Z', new Date('2026-12-17T12:00:00Z'))).toBe(2)
    expect(daysSince('2026-12-18T00:00:00Z', new Date('2026-12-17T12:00:00Z'))).toBe(0)
  })
})

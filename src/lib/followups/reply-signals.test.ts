import { describe, expect, it } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import {
  applyCustomerReplySignals,
  flagPaymentClaim,
  looksLikePaymentClaim,
  rescheduleQuoteFollowUp,
} from './reply-signals'

const NOW = new Date('2026-12-17T05:30:00Z')

interface Call {
  table: string
  op: string
  payload?: unknown
  filters: [string, ...unknown[]][]
}

/** Minimal chainable fake: every call is recorded; results come from `results`. */
function fakeDb(results: Record<string, { data?: unknown; error?: { message: string } | null }>) {
  const calls: Call[] = []
  const db = {
    from(table: string) {
      const call: Call = { table, op: 'select', filters: [] }
      calls.push(call)
      const result = () => results[`${table}.${call.op}`] ?? { data: [], error: null }
      const chain: Record<string, unknown> = {}
      for (const name of ['eq', 'in', 'is', 'not']) {
        chain[name] = (...args: unknown[]) => {
          call.filters.push([name, ...args])
          return chain
        }
      }
      chain.select = () => chain
      chain.update = (payload: unknown) => {
        call.op = 'update'
        call.payload = payload
        return chain
      }
      chain.then = (resolve: (v: unknown) => unknown) => resolve(result())
      return chain
    },
  }
  return { db: db as unknown as SupabaseClient, calls }
}

describe('looksLikePaymentClaim', () => {
  it('reads common "I paid" messages', () => {
    expect(looksLikePaymentClaim('Payment done')).toBe(true)
    expect(looksLikePaymentClaim('payment kar diya bhai')).toBe(true)
    expect(looksLikePaymentClaim('paise bhej diya, check karo')).toBe(true)
    expect(looksLikePaymentClaim('पेमेंट कर दिया')).toBe(true)
    expect(looksLikePaymentClaim('UTR 412345678901')).toBe(true)
  })

  it('does not treat a question about paying as a claim', () => {
    expect(looksLikePaymentClaim('Can I pay with gpay?')).toBe(false)
    expect(looksLikePaymentClaim('how much is to be paid?')).toBe(false)
    expect(looksLikePaymentClaim('ok thanks')).toBe(false)
    expect(looksLikePaymentClaim(null)).toBe(false)
  })

  it('reads a described payment screenshot', () => {
    expect(
      looksLikePaymentClaim(null, 'A PhonePe screen showing ₹2,500 paid successfully to Sharma Traders.'),
    ).toBe(true)
    expect(looksLikePaymentClaim(null, 'A photo of blue ceramic tiles in a box.')).toBe(false)
  })
})

describe('rescheduleQuoteFollowUp', () => {
  it('moves open quote follow-ups and the deal date, leaving the stage alone', async () => {
    const { db, calls } = fakeDb({
      'follow_up_tasks.select': { data: [{ id: 't1', deal_id: 'd1' }], error: null },
    })
    const iso = await rescheduleQuoteFollowUp({
      db,
      accountId: 'a1',
      contactId: 'c1',
      text: 'not now, March',
      now: NOW,
    })
    expect(iso).toBe('2027-03-01T04:30:00.000Z')
    const taskUpdate = calls.find((c) => c.table === 'follow_up_tasks' && c.op === 'update')
    expect(taskUpdate?.payload).toEqual({ due_at: iso })
    const dealUpdate = calls.find((c) => c.table === 'deals')
    expect(dealUpdate?.payload).toEqual({ next_followup_at: iso })
    expect(JSON.stringify(dealUpdate?.payload)).not.toContain('stage')
  })

  it('does nothing without a "later" reply', async () => {
    const { db, calls } = fakeDb({})
    expect(
      await rescheduleQuoteFollowUp({ db, accountId: 'a1', contactId: 'c1', text: 'price?', now: NOW }),
    ).toBeNull()
    expect(calls).toHaveLength(0)
  })

  it('does nothing when no quote is being chased', async () => {
    const { db, calls } = fakeDb({ 'follow_up_tasks.select': { data: [], error: null } })
    expect(
      await rescheduleQuoteFollowUp({ db, accountId: 'a1', contactId: 'c1', text: 'next week', now: NOW }),
    ).toBeNull()
    expect(calls.filter((c) => c.op === 'update')).toHaveLength(0)
  })
})

describe('flagPaymentClaim', () => {
  it('flags only pending, unflagged payments of this contact', async () => {
    const { db, calls } = fakeDb({
      'payment_requests.update': { data: [{ id: 'p1' }], error: null },
    })
    const n = await flagPaymentClaim({ db, accountId: 'a1', contactId: 'c1', text: 'payment done', now: NOW })
    expect(n).toBe(1)
    const update = calls[0]
    expect(update.payload).toEqual({ customer_says_paid_at: NOW.toISOString() })
    expect(update.filters).toContainEqual(['eq', 'status', 'pending'])
    expect(update.filters).toContainEqual(['eq', 'contact_id', 'c1'])
    expect(update.filters).toContainEqual(['is', 'customer_says_paid_at', null])
    expect(JSON.stringify(update.payload)).not.toContain('"paid"')
  })
})

describe('applyCustomerReplySignals', () => {
  it('survives a missing table (migration not applied yet)', async () => {
    const { db } = fakeDb({
      'follow_up_tasks.select': { data: null, error: { message: 'relation does not exist' } },
      'payment_requests.update': { data: null, error: { message: 'relation does not exist' } },
    })
    await expect(
      applyCustomerReplySignals({ db, accountId: 'a1', contactId: 'c1', text: 'paid, next week baat karte', now: NOW }),
    ).resolves.toEqual({ rescheduledTo: null, paymentsFlagged: 0 })
  })
})

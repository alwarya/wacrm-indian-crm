import { describe, expect, it } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import {
  indiaMorningAfter,
  quoteFollowUpTitle,
  recordInvoiceFollowThrough,
  resolveFollowUpAt,
} from './follow-through'

const NOW = new Date('2026-12-17T20:00:00Z') // 18 Dec, 01:30 IST

interface Call {
  table: string
  op: string
  payload?: unknown
  filters: [string, ...unknown[]][]
}

type Result = { data?: unknown; error?: { message: string; code?: string } | null }

function fakeDb(results: Record<string, Result>) {
  const calls: Call[] = []
  const db = {
    from(table: string) {
      const call: Call = { table, op: 'select', filters: [] }
      calls.push(call)
      const result = () => results[`${table}.${call.op}`] ?? { data: null, error: null }
      const chain: Record<string, unknown> = {}
      for (const name of ['eq', 'in', 'is', 'not', 'order', 'limit']) {
        chain[name] = (...args: unknown[]) => {
          call.filters.push([name, ...args])
          return chain
        }
      }
      chain.select = () => chain
      chain.single = () => Promise.resolve(result())
      chain.maybeSingle = () => Promise.resolve(result())
      for (const op of ['update', 'insert']) {
        chain[op] = (payload: unknown) => {
          call.op = op
          call.payload = payload
          return chain
        }
      }
      chain.then = (resolve: (v: unknown) => unknown) => resolve(result())
      return chain
    },
  }
  return { db: db as unknown as SupabaseClient, calls }
}

const base = {
  accountId: 'acc',
  userId: 'user',
  invoiceId: 'inv',
  invoiceNumber: 'PI/0012',
  grandTotalPaise: 1_250_00,
  contactId: 'contact',
  conversationId: 'conv',
  now: NOW,
}

describe('indiaMorningAfter', () => {
  it('is 10 AM India time on the next India day', () => {
    // 18 Dec 01:30 IST + 1 day = 19 Dec 10:00 IST = 04:30 UTC
    expect(indiaMorningAfter(NOW, 1).toISOString()).toBe('2026-12-19T04:30:00.000Z')
    expect(indiaMorningAfter(NOW, 7).toISOString()).toBe('2026-12-25T04:30:00.000Z')
  })
})

describe('resolveFollowUpAt', () => {
  it('reads null / none as no follow-up and junk as the default', () => {
    expect(resolveFollowUpAt(null, NOW)).toBeNull()
    expect(resolveFollowUpAt('none', NOW)).toBeNull()
    expect(resolveFollowUpAt('not a date', NOW)).toBeUndefined()
    expect(resolveFollowUpAt(undefined, NOW)).toBeUndefined()
  })

  it('never returns a past date', () => {
    expect(resolveFollowUpAt('2020-01-01T00:00:00Z', NOW)?.toISOString()).toBe(
      indiaMorningAfter(NOW, 1).toISOString(),
    )
    expect(resolveFollowUpAt('2026-12-20T04:30:00Z', NOW)?.toISOString()).toBe('2026-12-20T04:30:00.000Z')
  })
})

describe('recordInvoiceFollowThrough', () => {
  it('creates a quote chase for tomorrow 10 AM, linked to the quote and the open deal', async () => {
    const { db, calls } = fakeDb({
      'deals.select': { data: { id: 'deal' } },
      'follow_up_tasks.insert': { data: { id: 'task' } },
    })
    const out = await recordInvoiceFollowThrough(db, { ...base, kind: 'proforma' })
    expect(out.followUpTaskId).toBe('task')

    const close = calls.find((c) => c.table === 'follow_up_tasks' && c.op === 'update')
    expect(close?.payload).toEqual({ status: 'done' })
    expect(close?.filters).toContainEqual(['not', 'invoice_id', 'is', null])

    const insert = calls.find((c) => c.op === 'insert')
    expect(insert?.payload).toMatchObject({
      contact_id: 'contact',
      deal_id: 'deal',
      invoice_id: 'inv',
      title: quoteFollowUpTitle('PI/0012', 1_250_00),
      due_at: '2026-12-19T04:30:00.000Z',
    })
    const deal = calls.find((c) => c.table === 'deals' && c.op === 'update')
    expect(deal?.payload).toEqual({ next_followup_at: '2026-12-19T04:30:00.000Z' })
    // Never moves the deal stage.
    expect(JSON.stringify(deal?.payload)).not.toContain('stage')
  })

  it('skips the chase when staff pick "No reminder"', async () => {
    const { db, calls } = fakeDb({})
    const out = await recordInvoiceFollowThrough(db, { ...base, kind: 'proforma', followUpAt: null })
    expect(out).toEqual({})
    expect(calls).toHaveLength(0)
  })

  it('records a sent tax invoice as money still owed', async () => {
    const { db, calls } = fakeDb({ 'payment_requests.insert': { data: { id: 'pr' } } })
    const out = await recordInvoiceFollowThrough(db, { ...base, kind: 'tax_invoice' })
    expect(out.paymentRequestId).toBe('pr')
    expect(calls[0].payload).toMatchObject({
      source: 'invoice',
      amount: 1250,
      invoice_id: 'inv',
      contact_id: 'contact',
    })
  })

  it('treats a resent invoice (unique clash) as already recorded, without throwing', async () => {
    const { db } = fakeDb({
      'payment_requests.insert': { data: null, error: { message: 'dup', code: '23505' } },
    })
    await expect(recordInvoiceFollowThrough(db, { ...base, kind: 'invoice' })).resolves.toEqual({})
  })

  it('never throws when the database does', async () => {
    const db = {
      from() {
        throw new Error('boom')
      },
    } as unknown as SupabaseClient
    await expect(recordInvoiceFollowThrough(db, { ...base, kind: 'proforma' })).resolves.toEqual({})
  })
})

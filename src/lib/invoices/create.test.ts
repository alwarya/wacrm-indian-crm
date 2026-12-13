import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'

const sendMock = vi.fn()
vi.mock('@/lib/whatsapp/send-message', () => {
  class SendMessageError extends Error {
    constructor(
      public code: string,
      message: string,
      public status = 400,
    ) {
      super(message)
    }
  }
  return { SendMessageError, sendMessageToConversation: (...a: unknown[]) => sendMock(...a) }
})

import { SendMessageError } from '@/lib/whatsapp/send-message'
import { createInvoice, localIsoDate, type CreateInvoiceInput } from './create'

const ACCOUNT = {
  name: 'Sharma Watches',
  invoice_legal_name: 'Sharma Watch House',
  invoice_address: '12 MG Road, Pune',
  invoice_state_code: '27',
  gstin: '27AAPFU0939F1ZV',
  invoice_phone: null,
  invoice_email: null,
  invoice_prefix: 'SWH',
  invoice_terms: null,
  invoice_bank_details: null,
  upi_id: 'sharma@okhdfcbank',
  timezone: 'Asia/Kolkata',
}

interface Recorded {
  inserts: Record<string, unknown>[]
  updates: { table: string; patch: Record<string, unknown> }[]
  uploads: { path: string; bytes: Uint8Array }[]
  rpc: Record<string, unknown>[]
}

function fakeDb(account: Record<string, unknown> = ACCOUNT, serial = 7) {
  const rec: Recorded = { inserts: [], updates: [], uploads: [], rpc: [] }
  const contact = { id: 'contact-1', name: 'Priya', phone: '919123456789', address: null, gstin: null }
  const db = {
    from(table: string) {
      const chain: Record<string, unknown> = {}
      const self = () => chain
      Object.assign(chain, {
        select: self,
        eq: self,
        maybeSingle: async () =>
          table === 'conversations'
            ? { data: { id: 'conv-1', contact_id: 'contact-1', contact }, error: null }
            : { data: null, error: null },
        single: async () =>
          table === 'accounts'
            ? { data: account, error: null }
            : { data: { id: 'inv-1' }, error: null },
        insert: (row: Record<string, unknown>) => {
          rec.inserts.push(row)
          return chain
        },
        update: (patch: Record<string, unknown>) => {
          rec.updates.push({ table, patch })
          return { eq: () => ({ eq: async () => ({ error: null }), then: (r: (v: unknown) => void) => r({ error: null }) }) }
        },
      })
      return chain
    },
    rpc: async (_fn: string, args: Record<string, unknown>) => {
      rec.rpc.push(args)
      return { data: serial, error: null }
    },
    storage: {
      from: () => ({
        upload: async (path: string, bytes: Uint8Array) => {
          rec.uploads.push({ path, bytes })
          return { error: null }
        },
        getPublicUrl: (path: string) => ({ data: { publicUrl: `https://cdn.example/${path}` } }),
      }),
    },
  }
  return { db: db as unknown as SupabaseClient, rec }
}

const BASE: CreateInvoiceInput = {
  conversationId: 'conv-1',
  kind: 'tax_invoice',
  buyer: { name: 'Priya Mehta', address: 'Bengaluru', stateCode: '29' },
  items: [{ description: 'Watch', quantity: 6, unitPrice: 2500, gstRate: 18, hsnSac: '9102' }],
}

const NOW = new Date('2026-12-13T08:00:00Z')

beforeEach(() => {
  sendMock.mockReset()
  sendMock.mockResolvedValue({ messageId: 'msg-1', whatsappMessageId: 'wamid.1' })
})

describe('createInvoice', () => {
  it('issues, stores and sends a tax invoice with IGST across states', async () => {
    const { db, rec } = fakeDb()
    const r = await createInvoice(db, 'acct-1', 'user-1', BASE, NOW)

    expect(r.invoiceNumber).toBe('SWH/26-27/0007')
    expect(r.sent).toBe(true)
    expect(r.grandTotalPaise).toBe(1770000)
    expect(rec.rpc[0]).toEqual({ p_account_id: 'acct-1', p_series: 'invoice', p_financial_year: '2026-27' })

    const row = rec.inserts[0]
    expect(row).toMatchObject({
      kind: 'tax_invoice',
      invoice_number: 'SWH/26-27/0007',
      place_of_supply_state_code: '29',
      igst_total: 2700,
      cgst_total: 0,
      grand_total: 17700,
      status: 'issued',
    })
    expect(rec.uploads[0].path).toMatch(/^account-acct-1\/invoices\/[0-9a-f-]{36}\/SWH-26-27-0007\.pdf$/)
    expect(Buffer.from(rec.uploads[0].bytes.slice(0, 5)).toString()).toBe('%PDF-')

    const [, , sendParams] = sendMock.mock.calls[0]
    expect(sendParams).toMatchObject({
      conversationId: 'conv-1',
      messageType: 'document',
      filename: 'SWH-26-27-0007.pdf',
      contentText: 'Tax Invoice SWH/26-27/0007\nTotal: ₹17,700.00',
    })
    expect(rec.updates).toContainEqual({ table: 'invoices', patch: { status: 'sent', message_id: 'msg-1' } })
  })

  it('takes the place of supply from the buyer GSTIN and splits CGST/SGST in-state', async () => {
    const { db, rec } = fakeDb()
    await createInvoice(
      db,
      'acct-1',
      'user-1',
      { ...BASE, buyer: { name: 'Acme Traders', gstin: '27aapfu0939f1zv', stateCode: '29' } },
      NOW,
    )
    expect(rec.inserts[0]).toMatchObject({ place_of_supply_state_code: '27', cgst_total: 1350, sgst_total: 1350, igst_total: 0 })
  })

  it('numbers proformas in their own PI series', async () => {
    const { db, rec } = fakeDb(ACCOUNT, 3)
    const r = await createInvoice(db, 'acct-1', 'user-1', { ...BASE, kind: 'proforma' }, NOW)
    expect(r.invoiceNumber).toBe('PI/26-27/0003')
    expect(rec.rpc[0]).toMatchObject({ p_series: 'proforma' })
  })

  it('keeps the invoice when the send fails (e.g. 24-hour window closed)', async () => {
    sendMock.mockRejectedValue(new SendMessageError('window_closed', 'The 24-hour window is closed', 422))
    const { db, rec } = fakeDb()
    const r = await createInvoice(db, 'acct-1', 'user-1', BASE, NOW)
    expect(r.sent).toBe(false)
    expect(r.sendError).toEqual({ code: 'window_closed', message: 'The 24-hour window is closed' })
    expect(rec.inserts).toHaveLength(1)
    expect(rec.updates.find((u) => u.table === 'invoices')).toBeUndefined()
  })

  it('does not send when asked not to', async () => {
    const { db } = fakeDb()
    const r = await createInvoice(db, 'acct-1', 'user-1', { ...BASE, send: false }, NOW)
    expect(r.sent).toBe(false)
    expect(sendMock).not.toHaveBeenCalled()
  })

  it('refuses a tax invoice without a seller GSTIN, before taking a number', async () => {
    const { db, rec } = fakeDb({ ...ACCOUNT, gstin: null })
    await expect(createInvoice(db, 'acct-1', 'user-1', BASE, NOW)).rejects.toThrow('Add your GSTIN')
    expect(rec.rpc).toHaveLength(0)
  })

  it('issues a no-GST invoice for a seller without a GSTIN', async () => {
    const { db, rec } = fakeDb({ ...ACCOUNT, gstin: null })
    const r = await createInvoice(db, 'acct-1', 'user-1', { ...BASE, kind: 'invoice' }, NOW)
    expect(r.grandTotalPaise).toBe(1500000)
    expect(rec.inserts[0]).toMatchObject({ cgst_total: 0, sgst_total: 0, igst_total: 0 })
  })

  it('rejects an invalid buyer GSTIN before taking a number', async () => {
    const { db, rec } = fakeDb()
    await expect(
      createInvoice(db, 'acct-1', 'user-1', { ...BASE, buyer: { name: 'X', gstin: '27AAPFU0939F1ZA' } }, NOW),
    ).rejects.toThrow("GSTIN doesn't look right")
    expect(rec.rpc).toHaveLength(0)
  })

  it('rejects bad items before taking a number', async () => {
    const { db, rec } = fakeDb()
    await expect(createInvoice(db, 'acct-1', 'user-1', { ...BASE, items: [] }, NOW)).rejects.toThrow(
      'Add at least one item',
    )
    expect(rec.rpc).toHaveLength(0)
  })
})

describe('localIsoDate', () => {
  it("uses the business's time zone, not UTC", () => {
    // 20:00 UTC on 31 March is already 1 April in India — a new financial year.
    expect(localIsoDate(new Date('2027-03-31T20:00:00Z'), 'Asia/Kolkata')).toBe('2027-04-01')
  })
  it('falls back to India time for an unknown zone', () => {
    expect(localIsoDate(new Date('2027-03-31T20:00:00Z'), 'Not/AZone')).toBe('2027-04-01')
  })
})

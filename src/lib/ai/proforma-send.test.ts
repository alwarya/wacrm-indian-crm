import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'

const createInvoice = vi.fn()
vi.mock('@/lib/invoices/create', () => ({ createInvoice: (...a: unknown[]) => createInvoice(...a) }))

import { AUTO_PROFORMA_NOTE, sendAutoProforma } from './proforma'

function db(contact: Record<string, unknown> | null): SupabaseClient {
  const chain = {
    from: () => chain,
    select: () => chain,
    eq: () => chain,
    maybeSingle: () => Promise.resolve({ data: contact, error: null }),
  }
  return chain as unknown as SupabaseClient
}

const ITEMS = [{ description: 'Watch', quantity: 50, unitPrice: 5000, gstRate: 18 }]

describe('sendAutoProforma', () => {
  it('issues a bot-sent proforma for the contact', async () => {
    createInvoice.mockResolvedValue({ sent: true })
    await sendAutoProforma({
      db: db({ name: 'Priya', phone: '919876543210', address: 'Pune', gstin: '27AAPFU0939F1ZV' }),
      accountId: 'acct',
      conversationId: 'conv',
      contactId: 'contact',
      configOwnerUserId: 'owner',
      items: ITEMS,
    })
    expect(createInvoice).toHaveBeenCalledWith(expect.anything(), 'acct', 'owner', {
      conversationId: 'conv',
      kind: 'proforma',
      buyer: { name: 'Priya', address: 'Pune', phone: '+919876543210', gstin: '27AAPFU0939F1ZV' },
      items: ITEMS,
      notes: AUTO_PROFORMA_NOTE,
      send: true,
      sentByAi: true,
    })
  })

  it('falls back to the phone for a nameless contact and drops a bad GSTIN', async () => {
    createInvoice.mockClear()
    await sendAutoProforma({
      db: db({ name: null, phone: '919876543210', address: null, gstin: 'NOT-A-GSTIN' }),
      accountId: 'acct',
      conversationId: 'conv',
      contactId: 'contact',
      configOwnerUserId: 'owner',
      items: ITEMS,
    })
    expect(createInvoice.mock.calls[0][3].buyer).toEqual({
      name: '+919876543210',
      address: null,
      phone: '+919876543210',
      gstin: null,
    })
  })
})

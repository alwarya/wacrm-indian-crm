import type { SupabaseClient } from '@supabase/supabase-js'
import { resolveCatalogueRef, type Catalogue } from './catalogue'
import type { ProformaRequest } from './types'
import { createInvoice, type CreateInvoiceResult } from '@/lib/invoices/create'
import type { InvoiceLineInput } from '@/lib/invoices/gst'
import { isValidGstin } from '@/lib/invoices/states'

// ============================================================
// Automatic proforma (quotation) from the AI auto-reply.
//
// The model only names catalogue codes and quantities; every price, GST
// rate, SKU and HSN comes from the business's own product list here, so
// a model mistake can at worst pick the wrong product, never invent a
// price. Proformas are quotations, not tax invoices, and are numbered in
// their own series, so they never use up a tax-invoice number.
// ============================================================

export const AUTO_PROFORMA_NOTE =
  'Quotation prepared automatically from our price list. Prices are subject to availability; the final invoice follows once you confirm the order.'

/**
 * Turn the model's request into priced invoice lines, or null when any
 * code doesn't match a catalogue product (then a human should handle it).
 */
export function resolveProformaItems(
  catalogue: Catalogue,
  request: ProformaRequest,
): InvoiceLineInput[] | null {
  const lines: InvoiceLineInput[] = []
  for (const item of request.items) {
    const product = resolveCatalogueRef(catalogue, item.ref)
    if (!product) return null
    lines.push({
      description: product.name,
      sku: product.sku,
      hsnSac: product.hsn_sac ?? null,
      unit: product.unit,
      quantity: item.quantity,
      unitPrice: Number(product.unit_price),
      gstRate: Number(product.gst_rate),
      priceIncludesGst: product.price_includes_gst,
    })
  }
  return lines.length > 0 ? lines : null
}

/**
 * Issue a proforma for the customer in this conversation and send it as a
 * PDF in the chat, marked as the bot's message. Throws on failure.
 */
export async function sendAutoProforma(args: {
  db: SupabaseClient
  accountId: string
  conversationId: string
  contactId: string
  /** Recorded as the invoice's creator (the WhatsApp config owner). */
  configOwnerUserId: string
  items: InvoiceLineInput[]
}): Promise<CreateInvoiceResult> {
  const { db, accountId, conversationId, contactId, configOwnerUserId, items } = args

  const { data: contact } = await db
    .from('contacts')
    .select('name, phone, address, gstin')
    .eq('id', contactId)
    .eq('account_id', accountId)
    .maybeSingle()
  const c = (contact ?? {}) as {
    name?: string | null
    phone?: string | null
    address?: string | null
    gstin?: string | null
  }
  const phone = c.phone ? `+${c.phone.replace(/^\+/, '')}` : null

  return createInvoice(db, accountId, configOwnerUserId, {
    conversationId,
    kind: 'proforma',
    buyer: {
      name: c.name?.trim() || phone || 'Customer',
      address: c.address ?? null,
      phone,
      // A malformed stored GSTIN must not block the quotation.
      gstin: c.gstin && isValidGstin(c.gstin) ? c.gstin : null,
    },
    items,
    notes: AUTO_PROFORMA_NOTE,
    send: true,
    sentByAi: true,
  })
}

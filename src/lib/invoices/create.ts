import { randomUUID } from 'node:crypto'
import type { SupabaseClient } from '@supabase/supabase-js'
import {
  INVOICE_KIND_TITLES,
  InvoiceInputError,
  computeInvoice,
  financialYear,
  formatInvoiceNumber,
  formatRupees,
  type InvoiceKind,
  type InvoiceLineInput,
} from './gst'
import { renderInvoicePdf } from './pdf'
import { gstStateName, gstinStateCode, isGstStateCode, isValidGstin, normalizeGstin } from './states'
import type { InvoiceDocument, InvoiceParty, InvoiceSeller } from './types'
import { buildMediaPath } from '@/lib/storage/upload-media'
import { SendMessageError, sendMessageToConversation } from '@/lib/whatsapp/send-message'
import { recordInvoiceFollowThrough } from './follow-through'

export const INVOICE_BUCKET = 'chat-media'

export interface CreateInvoiceInput {
  conversationId: string
  kind: InvoiceKind
  buyer: {
    name: string
    address?: string | null
    phone?: string | null
    gstin?: string | null
    stateCode?: string | null
  }
  /** Overrides the place of supply; defaults to the buyer's GSTIN state,
   *  then the buyer's state, then the seller's state. */
  placeOfSupplyStateCode?: string | null
  items: InvoiceLineInput[]
  notes?: string | null
  /** Send the PDF in the chat (default true). */
  send?: boolean
  /** Save the buyer's address / GSTIN back onto the contact. */
  saveBuyerToContact?: boolean
  /** Issued by the AI auto-reply: the chat message is marked as the bot's. */
  sentByAi?: boolean
  /** Proforma only: when to chase the quote. Default tomorrow 10 AM IST;
   *  null = no follow-up. */
  followUpAt?: Date | null
}

export interface CreateInvoiceResult {
  invoiceId: string
  invoiceNumber: string
  pdfUrl: string
  grandTotalPaise: number
  sent: boolean
  /** Why it wasn't sent (e.g. the 24-hour window is closed). */
  sendError?: { code: string; message: string }
}

interface AccountRow {
  name: string | null
  invoice_legal_name: string | null
  invoice_address: string | null
  invoice_state_code: string | null
  gstin: string | null
  invoice_phone: string | null
  invoice_email: string | null
  invoice_prefix: string | null
  invoice_terms: string | null
  invoice_bank_details: string | null
  upi_id: string | null
  timezone: string | null
}

const ACCOUNT_COLUMNS =
  'name, invoice_legal_name, invoice_address, invoice_state_code, gstin, invoice_phone, invoice_email, invoice_prefix, invoice_terms, invoice_bank_details, upi_id, timezone'

/** Today's date (YYYY-MM-DD) in the business's time zone. */
export function localIsoDate(now: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  } catch {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  }
}

const clip = (v: string | null | undefined, max: number): string | null => {
  const s = v?.trim()
  return s ? s.slice(0, max) : null
}

/**
 * Issue an invoice for the customer in a conversation: validate, take the
 * next number, render the PDF, store it, record the invoice, and (by
 * default) send it in the chat as a WhatsApp document.
 *
 * `db` is the caller's RLS-scoped client, so every read and write is held
 * to the caller's account membership. Throws `InvoiceInputError` for
 * anything the agent can fix.
 */
export async function createInvoice(
  db: SupabaseClient,
  accountId: string,
  userId: string,
  input: CreateInvoiceInput,
  now: Date = new Date(),
): Promise<CreateInvoiceResult> {
  const { kind } = input
  if (!['proforma', 'tax_invoice', 'invoice'].includes(kind)) {
    throw new InvoiceInputError('Unknown invoice type')
  }

  // ---------- Conversation + contact ----------
  const { data: conv, error: convErr } = await db
    .from('conversations')
    .select('id, contact_id, contact:contacts(id, name, phone, address, gstin)')
    .eq('id', input.conversationId)
    .eq('account_id', accountId)
    .maybeSingle()
  if (convErr || !conv) throw new InvoiceInputError('Conversation not found')
  const contact = (Array.isArray(conv.contact) ? conv.contact[0] : conv.contact) as {
    id: string
    name: string | null
    phone: string | null
    address: string | null
    gstin: string | null
  } | null

  // ---------- Seller ----------
  const { data: acct, error: acctErr } = await db
    .from('accounts')
    .select(ACCOUNT_COLUMNS)
    .eq('id', accountId)
    .single()
  if (acctErr || !acct) throw new Error(`Could not load business details: ${acctErr?.message ?? 'not found'}`)
  const a = acct as unknown as AccountRow

  const sellerGstin = a.gstin ? normalizeGstin(a.gstin) : null
  if (kind === 'tax_invoice' && !sellerGstin) {
    throw new InvoiceInputError('Add your GSTIN in Settings → Invoices to issue a tax invoice')
  }
  if (kind === 'invoice' && sellerGstin) {
    throw new InvoiceInputError('Your business has a GSTIN, so issue a tax invoice instead')
  }
  const sellerState = (sellerGstin ? gstinStateCode(sellerGstin) : null) ?? a.invoice_state_code ?? null
  const sellerName = clip(a.invoice_legal_name, 200) ?? clip(a.name, 200)
  if (!sellerName) throw new InvoiceInputError('Add your business name in Settings → Invoices')

  const seller: InvoiceSeller = {
    name: sellerName,
    address: clip(a.invoice_address, 500),
    phone: clip(a.invoice_phone, 40),
    email: clip(a.invoice_email, 200),
    gstin: sellerGstin,
    stateCode: sellerState,
    stateName: gstStateName(sellerState),
    bankDetails: clip(a.invoice_bank_details, 500),
    upiId: clip(a.upi_id, 100),
    terms: clip(a.invoice_terms, 1000),
  }

  // ---------- Buyer ----------
  const buyerName = clip(input.buyer.name, 200)
  if (!buyerName) throw new InvoiceInputError("Add the customer's name")
  let buyerGstin: string | null = null
  if (input.buyer.gstin && input.buyer.gstin.trim()) {
    buyerGstin = normalizeGstin(input.buyer.gstin)
    if (!isValidGstin(buyerGstin)) throw new InvoiceInputError("The customer's GSTIN doesn't look right")
  }
  const buyerStateInput = input.buyer.stateCode && isGstStateCode(input.buyer.stateCode) ? input.buyer.stateCode : null
  const buyerState = gstinStateCode(buyerGstin) ?? buyerStateInput
  const buyer: InvoiceParty = {
    name: buyerName,
    address: clip(input.buyer.address, 500),
    phone: clip(input.buyer.phone, 40),
    gstin: buyerGstin,
    stateCode: buyerState,
    stateName: gstStateName(buyerState),
  }

  // ---------- Place of supply + tax ----------
  const posInput =
    input.placeOfSupplyStateCode && isGstStateCode(input.placeOfSupplyStateCode)
      ? input.placeOfSupplyStateCode
      : null
  const placeOfSupply = posInput ?? buyerState ?? sellerState
  const chargesGst = !!sellerGstin
  if (chargesGst && !placeOfSupply) throw new InvoiceInputError('Choose the place of supply')
  const intraState = !placeOfSupply || !sellerState || placeOfSupply === sellerState
  const totals = computeInvoice(input.items, { chargesGst, intraState })

  // ---------- Number ----------
  const issueDate = localIsoDate(now, a.timezone || 'Asia/Kolkata')
  const fy = financialYear(new Date(`${issueDate}T12:00:00Z`))
  const series = kind === 'proforma' ? 'proforma' : 'invoice'
  const { data: serial, error: serialErr } = await db.rpc('next_invoice_number', {
    p_account_id: accountId,
    p_series: series,
    p_financial_year: fy,
  })
  if (serialErr || typeof serial !== 'number') {
    throw new Error(`Could not number the invoice (migration 072 applied?): ${serialErr?.message ?? 'no number'}`)
  }
  const prefix = kind === 'proforma' ? 'PI' : a.invoice_prefix || 'INV'
  const invoiceNumber = formatInvoiceNumber(prefix, fy, serial)

  const document: InvoiceDocument = {
    kind,
    number: invoiceNumber,
    issueDate,
    seller,
    buyer,
    placeOfSupply: placeOfSupply ? { code: placeOfSupply, name: gstStateName(placeOfSupply) ?? placeOfSupply } : null,
    totals,
    notes: clip(input.notes, 1000),
  }

  // ---------- PDF ----------
  const pdf = await renderInvoicePdf(document)
  const fileName = `${invoiceNumber.replace(/\//g, '-')}.pdf`
  // Random folder: the bucket is public (Meta must fetch the file), so the
  // URL itself must not be guessable from the invoice number.
  const path = buildMediaPath(accountId, fileName, null, `invoices/${randomUUID()}`)
  const { error: upErr } = await db.storage
    .from(INVOICE_BUCKET)
    .upload(path, pdf, { contentType: 'application/pdf', upsert: false, cacheControl: '3600' })
  if (upErr) throw new Error(`Could not store the invoice PDF: ${upErr.message}`)
  const pdfUrl = db.storage.from(INVOICE_BUCKET).getPublicUrl(path).data.publicUrl

  // ---------- Record ----------
  const { data: inserted, error: insErr } = await db
    .from('invoices')
    .insert({
      account_id: accountId,
      contact_id: contact?.id ?? conv.contact_id ?? null,
      conversation_id: conv.id,
      kind,
      invoice_number: invoiceNumber,
      financial_year: fy,
      issue_date: issueDate,
      seller,
      buyer,
      items: totals.lines,
      place_of_supply_state_code: placeOfSupply,
      taxable_total: totals.taxablePaise / 100,
      cgst_total: totals.cgstPaise / 100,
      sgst_total: totals.sgstPaise / 100,
      igst_total: totals.igstPaise / 100,
      round_off: totals.roundOffPaise / 100,
      grand_total: totals.grandTotalPaise / 100,
      notes: document.notes,
      status: 'issued',
      pdf_path: path,
      created_by: userId,
    })
    .select('id')
    .single()
  if (insErr || !inserted) throw new Error(`Could not save the invoice: ${insErr?.message ?? 'no row'}`)

  // ---------- Contact details (optional) ----------
  if (input.saveBuyerToContact && contact) {
    const patch: Record<string, string> = {}
    if (buyer.address && buyer.address !== contact.address) patch.address = buyer.address
    if (buyerGstin && buyerGstin !== contact.gstin) patch.gstin = buyerGstin
    if (!contact.name && buyerName) patch.name = buyerName
    if (Object.keys(patch).length > 0) {
      const { error } = await db.from('contacts').update(patch).eq('id', contact.id).eq('account_id', accountId)
      if (error) console.warn('[invoices] saving buyer details to contact failed:', error.message)
    }
  }

  const result: CreateInvoiceResult = {
    invoiceId: inserted.id,
    invoiceNumber,
    pdfUrl,
    grandTotalPaise: totals.grandTotalPaise,
    sent: false,
  }
  if (input.send === false) return result

  // ---------- Send in chat ----------
  try {
    const caption = `${INVOICE_KIND_TITLES[kind]} ${invoiceNumber}\nTotal: ${formatRupees(totals.grandTotalPaise)}`
    const sent = await sendMessageToConversation(db, accountId, {
      conversationId: conv.id,
      messageType: 'document',
      contentText: caption,
      mediaUrl: pdfUrl,
      filename: fileName,
      senderId: userId,
      sentByAi: input.sentByAi === true,
    })
    await db
      .from('invoices')
      .update({ status: 'sent', message_id: sent.messageId })
      .eq('id', inserted.id)
    result.sent = true
  } catch (err) {
    // The invoice stays issued (its number is used); the agent can resend.
    result.sendError =
      err instanceof SendMessageError
        ? { code: err.code, message: err.message }
        : { code: 'send_failed', message: err instanceof Error ? err.message : String(err) }
    return result
  }

  // ---------- Follow-through (never throws) ----------
  await recordInvoiceFollowThrough(db, {
    accountId,
    userId,
    kind,
    invoiceId: inserted.id,
    invoiceNumber,
    grandTotalPaise: totals.grandTotalPaise,
    contactId: contact?.id ?? conv.contact_id ?? null,
    conversationId: conv.id,
    followUpAt: input.followUpAt,
    now,
  })
  return result
}

/** Convert an API body item (snake_case) to a line input. */
export function toLineInput(raw: Record<string, unknown>): InvoiceLineInput {
  const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() ? Number(v) : NaN)
  const str = (v: unknown) => (typeof v === 'string' ? v : null)
  const discount = raw.discount === undefined || raw.discount === null || raw.discount === '' ? 0 : num(raw.discount)
  return {
    description: str(raw.description) ?? '',
    sku: str(raw.sku),
    hsnSac: str(raw.hsn_sac)?.trim() || null,
    unit: str(raw.unit),
    quantity: num(raw.quantity),
    unitPrice: num(raw.unit_price),
    gstRate: num(raw.gst_rate ?? 0),
    priceIncludesGst: raw.price_includes_gst === true,
    discount,
  }
}


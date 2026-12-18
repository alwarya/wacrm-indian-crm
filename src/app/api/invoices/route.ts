import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'
import { InvoiceInputError } from '@/lib/invoices/gst'
import { createInvoice, toLineInput, type CreateInvoiceInput } from '@/lib/invoices/create'
import { resolveFollowUpAt } from '@/lib/invoices/follow-through'

// PDF rendering + storage upload + the WhatsApp send, in one request.
export const maxDuration = 30

/**
 * Issue an invoice (or proforma) for the customer in a conversation and
 * send it in the chat as a PDF. Body (snake_case):
 *
 *   conversation_id, kind ('proforma' | 'tax_invoice' | 'invoice'),
 *   buyer { name, address?, phone?, gstin?, state_code? },
 *   place_of_supply_state_code?, notes?, send? (default true),
 *   save_buyer_to_contact?, follow_up_at? (proforma: ISO time, or null
 *   for no follow-up; default tomorrow 10 AM IST), items [{ description, sku?, hsn_sac?, unit?,
 *   quantity, unit_price, gst_rate, price_includes_gst?, discount? }]
 */
export async function POST(request: Request) {
  try {
    // Same role as sending a message: the invoice goes to the customer.
    const { supabase, accountId, userId } = await requireRole('agent')

    const limit = await checkRateLimit(`invoice:${userId}`, RATE_LIMITS.send)
    if (!limit.success) return rateLimitResponse(limit)

    let body: Record<string, unknown>
    try {
      body = (await request.json()) as Record<string, unknown>
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
    }

    const buyer = (body.buyer ?? {}) as Record<string, unknown>
    const str = (v: unknown) => (typeof v === 'string' ? v : null)
    const input: CreateInvoiceInput = {
      conversationId: str(body.conversation_id) ?? '',
      kind: str(body.kind) as CreateInvoiceInput['kind'],
      buyer: {
        name: str(buyer.name) ?? '',
        address: str(buyer.address),
        phone: str(buyer.phone),
        gstin: str(buyer.gstin),
        stateCode: str(buyer.state_code),
      },
      placeOfSupplyStateCode: str(body.place_of_supply_state_code),
      items: Array.isArray(body.items)
        ? body.items.map((i) => toLineInput((i ?? {}) as Record<string, unknown>))
        : [],
      notes: str(body.notes),
      send: body.send !== false,
      saveBuyerToContact: body.save_buyer_to_contact === true,
      followUpAt: 'follow_up_at' in body ? resolveFollowUpAt(body.follow_up_at, new Date()) : undefined,
    }
    if (!input.conversationId) {
      return NextResponse.json({ error: 'conversation_id is required' }, { status: 400 })
    }

    try {
      const result = await createInvoice(supabase, accountId, userId, input)
      return NextResponse.json({
        invoice_id: result.invoiceId,
        invoice_number: result.invoiceNumber,
        pdf_url: result.pdfUrl,
        grand_total: result.grandTotalPaise / 100,
        sent: result.sent,
        send_error: result.sendError ?? null,
      })
    } catch (err) {
      if (err instanceof InvoiceInputError) {
        return NextResponse.json({ error: err.message }, { status: 400 })
      }
      throw err
    }
  } catch (error) {
    console.error('Error in invoices POST:', error)
    return toErrorResponse(error)
  }
}

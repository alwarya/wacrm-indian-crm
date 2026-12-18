import type { SupabaseClient } from '@supabase/supabase-js'
import type { InvoiceKind } from './gst'
import { formatRupees } from './gst'

/**
 * What happens after an invoice or quote reaches the customer:
 *
 *  - a proforma (quote) gets a follow-up task with the quote attached, so
 *    staff are reminded to chase it (tomorrow 10 AM by default);
 *  - a tax invoice / bill of supply is recorded as money the customer
 *    still owes, so it shows on the "who still owes" list.
 *
 * Never throws: the invoice is already sent, and a failure here must not
 * turn a successful send into an error for the agent.
 */

/** 10:00 India time, `days` days after `now` (India calendar). */
export function indiaMorningAfter(now: Date, days: number): Date {
  const IST_MS = 5.5 * 60 * 60 * 1000
  const ist = new Date(now.getTime() + IST_MS)
  const target = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + days, 10, 0, 0)
  return new Date(target - IST_MS)
}

/** The quote-chase date picked in the invoice dialog. */
export function resolveFollowUpAt(raw: unknown, now: Date): Date | null | undefined {
  if (raw === null || raw === false || raw === 'none') return null
  if (typeof raw !== 'string' || !raw.trim()) return undefined
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return undefined
  // Never in the past; at most a year out.
  const min = now.getTime()
  const max = now.getTime() + 366 * 24 * 60 * 60 * 1000
  if (d.getTime() < min) return indiaMorningAfter(now, 1)
  if (d.getTime() > max) return new Date(max)
  return d
}

export function quoteFollowUpTitle(invoiceNumber: string, grandTotalPaise: number): string {
  return `Follow up on quote ${invoiceNumber} (${formatRupees(grandTotalPaise)})`
}

export interface FollowThroughInput {
  accountId: string
  userId: string | null
  kind: InvoiceKind
  invoiceId: string
  invoiceNumber: string
  grandTotalPaise: number
  contactId: string | null
  conversationId: string
  /** undefined = default (tomorrow 10 AM IST), null = no follow-up. */
  followUpAt?: Date | null
  now?: Date
}

export async function recordInvoiceFollowThrough(
  db: SupabaseClient,
  input: FollowThroughInput,
): Promise<{ followUpTaskId?: string; paymentRequestId?: string }> {
  const now = input.now ?? new Date()
  const out: { followUpTaskId?: string; paymentRequestId?: string } = {}
  try {
    if (input.kind === 'proforma') {
      if (input.followUpAt === null || !input.contactId) return out
      const dueAt = input.followUpAt ?? indiaMorningAfter(now, 1)

      // One live quote chase per customer: the newest quote replaces older ones.
      await db
        .from('follow_up_tasks')
        .update({ status: 'done' })
        .eq('account_id', input.accountId)
        .eq('contact_id', input.contactId)
        .eq('status', 'open')
        .not('invoice_id', 'is', null)

      const { data: deal } = await db
        .from('deals')
        .select('id')
        .eq('account_id', input.accountId)
        .eq('contact_id', input.contactId)
        .eq('status', 'open')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      const { data: task, error } = await db
        .from('follow_up_tasks')
        .insert({
          account_id: input.accountId,
          contact_id: input.contactId,
          deal_id: deal?.id ?? null,
          invoice_id: input.invoiceId,
          assigned_to: input.userId,
          created_by: input.userId,
          title: quoteFollowUpTitle(input.invoiceNumber, input.grandTotalPaise),
          due_at: dueAt.toISOString(),
        })
        .select('id')
        .single()
      if (error) {
        console.warn('[invoices] quote follow-up not saved:', error.message)
        return out
      }
      out.followUpTaskId = task?.id
      if (deal?.id) {
        await db
          .from('deals')
          .update({ next_followup_at: dueAt.toISOString() })
          .eq('id', deal.id)
          .eq('account_id', input.accountId)
      }
      return out
    }

    // Tax invoice / bill of supply: the customer now owes this amount.
    if (input.grandTotalPaise <= 0) return out
    const { data: pr, error } = await db
      .from('payment_requests')
      .insert({
        account_id: input.accountId,
        contact_id: input.contactId,
        conversation_id: input.conversationId,
        invoice_id: input.invoiceId,
        source: 'invoice',
        amount: input.grandTotalPaise / 100,
        note: input.invoiceNumber,
        created_by: input.userId,
      })
      .select('id')
      .single()
    if (error) {
      // 23505: this invoice is already on the list (a resend).
      if (error.code !== '23505') console.warn('[invoices] payment record not saved:', error.message)
      return out
    }
    out.paymentRequestId = pr?.id
  } catch (err) {
    console.warn('[invoices] follow-through failed:', err instanceof Error ? err.message : err)
  }
  return out
}

import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'
import { INVOICE_BUCKET } from '@/lib/invoices/create'
import { formatRupees } from '@/lib/invoices/gst'
import { SendMessageError, sendMessageToConversation } from '@/lib/whatsapp/send-message'
import { WINDOW_CLOSED_CODE } from '@/lib/whatsapp/service-window'
import { NO_QUOTE_TEMPLATE_CODE, QUOTE_FOLLOWUP_TEMPLATE } from '@/lib/followups/quote-chase'

type Params = { params: Promise<{ taskId: string }> }


/**
 * Chase a quote from a quote follow-up task (Start My Day → Resend quote).
 *
 *  - Inside the 24-hour window: resend the quotation PDF in the chat.
 *  - Window closed: send the account's approved `quote_followup` template
 *    (customer name, quote number). Meta only allows templates then.
 *  - Window closed and no such template: 422 with `quote_template_missing`,
 *    and nothing is sent.
 *
 * On success the task is marked done. Everything runs on the caller's
 * RLS-scoped client, so another account's task is simply not found.
 */
export async function POST(_request: Request, { params }: Params) {
  try {
    const { supabase, accountId, userId } = await requireRole('agent')
    const limit = await checkRateLimit(`send:${userId}`, RATE_LIMITS.send)
    if (!limit.success) return rateLimitResponse(limit)

    const { taskId } = await params
    const { data: task } = await supabase
      .from('follow_up_tasks')
      .select('id, contact_id, invoice_id, status')
      .eq('id', taskId)
      .eq('account_id', accountId)
      .maybeSingle()
    if (!task || !task.invoice_id) {
      return NextResponse.json({ error: 'Quote follow-up not found' }, { status: 404 })
    }

    const { data: invoice } = await supabase
      .from('invoices')
      .select('id, invoice_number, grand_total, pdf_path, conversation_id, contact_id, status')
      .eq('id', task.invoice_id)
      .eq('account_id', accountId)
      .maybeSingle()
    if (!invoice || invoice.status === 'cancelled' || !invoice.pdf_path) {
      return NextResponse.json({ error: 'This quote is no longer available' }, { status: 404 })
    }

    // The quote's own chat, else the customer's latest chat.
    let conversationId: string | null = invoice.conversation_id
    if (!conversationId && task.contact_id) {
      const { data: conv } = await supabase
        .from('conversations')
        .select('id')
        .eq('account_id', accountId)
        .eq('contact_id', task.contact_id)
        .order('last_message_at', { ascending: false, nullsFirst: false })
        .limit(1)
        .maybeSingle()
      conversationId = conv?.id ?? null
    }
    if (!conversationId) {
      return NextResponse.json({ error: 'No chat found for this customer' }, { status: 404 })
    }

    const totalPaise = Math.round(Number(invoice.grand_total) * 100)
    const fileName = `${invoice.invoice_number.replace(/\//g, '-')}.pdf`
    const pdfUrl = supabase.storage.from(INVOICE_BUCKET).getPublicUrl(invoice.pdf_path).data.publicUrl

    let via: 'document' | 'template' = 'document'
    try {
      await sendMessageToConversation(supabase, accountId, {
        conversationId,
        messageType: 'document',
        contentText: `Quotation ${invoice.invoice_number}\nTotal: ${formatRupees(totalPaise)}`,
        mediaUrl: pdfUrl,
        filename: fileName,
        senderId: userId,
      })
    } catch (err) {
      if (!(err instanceof SendMessageError) || err.code !== WINDOW_CLOSED_CODE) throw err

      const { data: templates } = await supabase
        .from('message_templates')
        .select('name, language')
        .eq('name', QUOTE_FOLLOWUP_TEMPLATE)
        .eq('status', 'APPROVED')
        .limit(1)
      const template = templates?.[0]
      if (!template) {
        return NextResponse.json(
          {
            error:
              'The chat is older than 24 hours, so WhatsApp only allows an approved template. Submit the quote_followup template in Templates, then try again.',
            code: NO_QUOTE_TEMPLATE_CODE,
          },
          { status: 422 },
        )
      }

      const { data: contact } = task.contact_id
        ? await supabase.from('contacts').select('name').eq('id', task.contact_id).maybeSingle()
        : { data: null }
      const name = (contact?.name as string | null | undefined)?.trim() || 'there'
      const body = [name, invoice.invoice_number]
      await sendMessageToConversation(supabase, accountId, {
        conversationId,
        messageType: 'template',
        templateName: template.name,
        templateLanguage: template.language,
        templateParams: body,
        templateMessageParams: { body },
        senderId: userId,
      })
      via = 'template'
    }

    await supabase.from('follow_up_tasks').update({ status: 'done' }).eq('id', task.id)
    return NextResponse.json({ ok: true, via, conversation_id: conversationId })
  } catch (error) {
    if (error instanceof SendMessageError) {
      return NextResponse.json({ error: error.message, code: error.code }, { status: error.status })
    }
    console.error('Error in follow-ups resend-quote:', error)
    return toErrorResponse(error)
  }
}

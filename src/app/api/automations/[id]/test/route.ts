import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { testAutomationById } from '@/lib/automations/engine'
import type { Automation } from '@/types'

/**
 * POST /api/automations/[id]/test
 *
 * Interactive automation rule tester. Evaluates the trigger against
 * optional sample text and runs the steps on a chosen (or latest)
 * contact so the builder UI and Automations list can verify behavior live.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { supabase, accountId } = await requireRole('agent')
    const { id } = await params
    const body = (await request.json().catch(() => ({}))) as {
      contact_id?: string
      message_text?: string
      simulate_after_hours?: boolean
    }

    const { data: automation, error: autoErr } = await supabase
      .from('automations')
      .select('*')
      .eq('id', id)
      .eq('account_id', accountId)
      .maybeSingle()

    if (autoErr || !automation) {
      return NextResponse.json({ error: 'Automation not found' }, { status: 404 })
    }

    let contactId = body.contact_id ?? null
    if (!contactId) {
      const { data: firstContact } = await supabase
        .from('contacts')
        .select('id')
        .eq('account_id', accountId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      contactId = (firstContact as { id?: string } | null)?.id ?? null
    }

    let conversationId: string | undefined
    if (contactId) {
      const { data: conv } = await supabase
        .from('conversations')
        .select('id')
        .eq('account_id', accountId)
        .eq('contact_id', contactId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      if (conv?.id) {
        conversationId = conv.id as string
      } else {
        const { data: newConv } = await supabase
          .from('conversations')
          .insert({
            account_id: accountId,
            user_id: (automation as Automation).user_id,
            contact_id: contactId,
            status: 'open',
            unread_count: 0,
            last_message_text: body.message_text || 'Test trigger message',
            last_message_at: new Date().toISOString(),
          })
          .select('id')
          .single()
        conversationId = newConv?.id as string | undefined
      }
    }

    const outcome = await testAutomationById({
      automation: automation as Automation,
      contactId,
      context: {
        message_text: body.message_text || 'Hi, fees and batch timings?',
        conversation_id: conversationId,
        is_after_hours: body.simulate_after_hours,
      },
    })

    if (!outcome.matched) {
      return NextResponse.json({
        ok: true,
        matched: false,
        message:
          'Trigger condition did not match the sample message/inputs. Adjust keywords or test message.',
        log: null,
      })
    }

    let log = null
    if (outcome.logId) {
      const { data: logRow } = await supabase
        .from('automation_logs')
        .select('*')
        .eq('id', outcome.logId)
        .maybeSingle()
      log = logRow
    }

    return NextResponse.json({
      ok: true,
      matched: true,
      contactId,
      conversationId,
      log,
    })
  } catch (error) {
    return toErrorResponse(error)
  }
}

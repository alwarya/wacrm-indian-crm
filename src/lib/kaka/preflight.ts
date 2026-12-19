// Checks before Kaka goes live on FolloUp's own number, so customers
// never get two replies to one message. Used by GET /api/kaka/preflight
// and, in live mode, before every Kaka turn.

import type { SupabaseClient } from '@supabase/supabase-js'

/** Automations that answer a message by themselves (the same set the AI auto-reply stands down for). */
export const MESSAGE_TRIGGERS = ['new_message_received', 'keyword_match'] as const

export interface PreflightItem {
  id:
    | 'whatsapp_connected'
    | 'no_message_automations'
    | 'no_active_flows'
    | 'ai_for_questions'
    | 'sessions_table'
  ok: boolean
  /** Blocking items must be ok before live mode; others are warnings. */
  blocking: boolean
  detail: string
}

export interface PreflightResult {
  ok: boolean
  items: PreflightItem[]
}

/** Active automations that would also reply to an inbound message. */
export async function activeMessageAutomations(db: SupabaseClient, accountId: string): Promise<string[]> {
  const { data, error } = await db
    .from('automations')
    .select('id, name')
    .eq('account_id', accountId)
    .eq('is_active', true)
    .in('trigger_type', MESSAGE_TRIGGERS as unknown as string[])
    .limit(20)
  if (error) throw error
  return ((data ?? []) as Array<{ id: string; name?: string | null }>).map((r) => r.name || r.id)
}

export async function kakaPreflight(db: SupabaseClient, accountId: string): Promise<PreflightResult> {
  const items: PreflightItem[] = []

  const wa = await db.from('whatsapp_config').select('status').eq('account_id', accountId).maybeSingle()
  const connected = (wa.data as { status?: string } | null)?.status === 'connected'
  items.push({
    id: 'whatsapp_connected',
    ok: connected,
    blocking: true,
    detail: connected ? 'WhatsApp number connected.' : 'No connected WhatsApp number on this account.',
  })

  let automations: string[] = []
  let automationsError: string | null = null
  try {
    automations = await activeMessageAutomations(db, accountId)
  } catch (err) {
    automationsError = err instanceof Error ? err.message : String(err)
  }
  items.push({
    id: 'no_message_automations',
    ok: !automationsError && automations.length === 0,
    blocking: true,
    detail: automationsError
      ? `Could not read automations: ${automationsError}`
      : automations.length
        ? `Turn off these automations, which also reply to messages: ${automations.join(', ')}.`
        : 'No message automations are on.',
  })

  const flows = await db
    .from('flows')
    .select('id, name')
    .eq('account_id', accountId)
    .eq('status', 'active')
    .limit(20)
  const activeFlows = ((flows.data ?? []) as Array<{ id: string; name?: string | null }>).map((r) => r.name || r.id)
  items.push({
    id: 'no_active_flows',
    ok: !flows.error && activeFlows.length === 0,
    blocking: true,
    detail: flows.error
      ? `Could not read Flows: ${flows.error.message}`
      : activeFlows.length
        ? `Turn off these Flows: they answer first and Kaka stays quiet for those messages: ${activeFlows.join(', ')}.`
        : 'No Flows are active.',
  })

  const ai = await db.from('ai_configs').select('is_active').eq('account_id', accountId).maybeSingle()
  const aiOn = Boolean((ai.data as { is_active?: boolean } | null)?.is_active)
  items.push({
    id: 'ai_for_questions',
    ok: aiOn,
    blocking: false,
    detail: aiOn
      ? 'AI is on: typed questions outside the topic list get an AI answer (price-checked).'
      : 'AI is off: Kaka answers the fixed topics and offers a person for anything else.',
  })

  const sessions = await db.from('kaka_sessions').select('contact_id').eq('account_id', accountId).limit(1)
  items.push({
    id: 'sessions_table',
    ok: !sessions.error,
    blocking: true,
    detail: sessions.error ? 'Table kaka_sessions is missing: apply migration 085 first.' : 'Migration 085 is applied.',
  })

  return { ok: items.every((i) => i.ok || !i.blocking), items }
}

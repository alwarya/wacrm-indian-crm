// Saved Kakaji conversation state, one row per account + contact in
// kaka_sessions (migration 085). Service role only.

import type { SupabaseClient } from '@supabase/supabase-js'
import { initialState, type KakaLead, type KakaState, type OutMessage } from './journey'

/** Mock replies kept per contact so a tester can read what would have gone out. */
export const MOCK_OUTBOX_MAX = 40

export interface KakaSessionRow {
  state: KakaState
  mock_outbox: Array<{ at: string; message: OutMessage }> | null
}

/** Load the saved state; a missing row or an older/garbled shape starts fresh. */
export function reviveState(raw: unknown): KakaState {
  const base = initialState()
  if (!raw || typeof raw !== 'object') return base
  const r = raw as Partial<KakaState>
  if (r.v !== 1) {
    // Keep only the language from an unknown shape.
    return { ...base, lang: (r as { lang?: KakaState['lang'] }).lang ?? null }
  }
  return {
    ...base,
    ...r,
    history: Array.isArray(r.history) ? r.history.slice(-10) : [],
    lead: { ...base.lead, ...(r.lead ?? {}) },
  }
}

export async function loadKakaSession(
  db: SupabaseClient,
  accountId: string,
  contactId: string,
): Promise<KakaSessionRow> {
  const { data, error } = await db
    .from('kaka_sessions')
    .select('state, mock_outbox')
    .eq('account_id', accountId)
    .eq('contact_id', contactId)
    .maybeSingle()
  if (error) throw error
  return {
    state: reviveState(data?.state),
    mock_outbox: (data?.mock_outbox as KakaSessionRow['mock_outbox']) ?? null,
  }
}

export async function saveKakaSession(
  db: SupabaseClient,
  args: {
    accountId: string
    contactId: string
    state: KakaState
    lead?: KakaLead | null
    mockOutbox?: KakaSessionRow['mock_outbox']
  },
): Promise<void> {
  const row: Record<string, unknown> = {
    account_id: args.accountId,
    contact_id: args.contactId,
    state: args.state,
    mode: args.state.mode,
    language: args.state.lang,
    step: args.state.step,
    updated_at: new Date().toISOString(),
  }
  if (args.lead) {
    row.lead = args.lead
    row.lead_at = new Date().toISOString()
  }
  if (args.mockOutbox) row.mock_outbox = args.mockOutbox.slice(-MOCK_OUTBOX_MAX)
  const { error } = await db.from('kaka_sessions').upsert(row, { onConflict: 'account_id,contact_id' })
  if (error) throw error
}

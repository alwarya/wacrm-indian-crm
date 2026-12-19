// Runs one Kaka turn for an inbound WhatsApp message on FolloUp's own
// number: load the saved state, work out the replies, send them (or, in
// mock mode, only record them), save the state and act on side effects.
// Called from the WhatsApp webhook in place of the normal AI auto-reply,
// so the shop-owner proforma bot path can never run on this number.
// Never throws: a failure is logged and the message stays in the inbox
// for a person.

import type { SupabaseClient } from '@supabase/supabase-js'
import { supabaseAdmin } from '@/lib/ai/admin-client'
import { loadAiConfig } from '@/lib/ai/config'
import { buildConversationContext } from '@/lib/ai/context'
import { generateReply } from '@/lib/ai/generate'
import { logAiUsage } from '@/lib/ai/usage'
import { parseIndianMobile } from '@/lib/leads/indian-mobile'
import { checkReply } from './guardrails'
import { nextTurn, type KakaEffect, type KakaInput, type OutMessage } from './journey'
import { KAKA_KNOWLEDGE } from './knowledge'
import type { KakaLang } from './language'
import { kakaAllowsSender, kakaMode, type KakaEnv } from './mode'
import { activeMessageAutomations } from './preflight'
import { loadKakaSession, saveKakaSession } from './store'
import { buildKakaSystemPrompt, KAKA_UNSURE } from './system-prompt'
import { liveTransport, mockTransport } from './transport'

export interface KakaInboundArgs {
  accountId: string
  conversationId: string
  contactId: string
  configOwnerUserId: string
  /** Customer's WhatsApp number as stored on the contact (may be null for username-only senders). */
  contactPhone: string | null
  input: KakaInput
}

export type KakaOutcome = 'skipped_sender' | 'stood_down' | 'handled' | 'failed'

/** AI answer for a free question, or null to fall back to "I'll confirm". */
async function askAi(
  db: SupabaseClient,
  args: KakaInboundArgs,
  question: string,
  lang: KakaLang,
): Promise<string | null> {
  try {
    const config = await loadAiConfig(db, args.accountId)
    if (!config) return null
    const history = await buildConversationContext(db, args.conversationId, 10)
    const messages = history.length > 0 ? history : [{ role: 'user' as const, content: question }]
    const generated = await generateReply({
      config,
      systemPrompt: buildKakaSystemPrompt(lang),
      messages,
      reminder: `Answer only from FACTS. If unsure, reply exactly ${KAKA_UNSURE}.`,
    })
    await logAiUsage(db, {
      accountId: args.accountId,
      conversationId: args.conversationId,
      mode: 'auto_reply',
      provider: config.provider,
      model: config.model,
      usage: generated.usage,
    })
    const text = generated.text.trim()
    if (!text || generated.handoff || generated.proforma || text.includes(KAKA_UNSURE)) return null
    const check = checkReply(text, KAKA_KNOWLEDGE)
    if (!check.ok) {
      console.warn('[kaka] AI answer blocked by guard:', check.reasons.join('; '))
      return null
    }
    return text.slice(0, 1000)
  } catch (err) {
    console.warn('[kaka] AI answer failed:', err instanceof Error ? err.message : err)
    return null
  }
}

function leadNote(effect: Extract<KakaEffect, { type: 'lead' }>): string {
  const l = effect.lead
  const shop = effect.businessText ?? effect.business ?? 'not given'
  const wants = l.intent === 'call' ? `a call${l.callSlot ? ` (${l.callSlot})` : ''}` : 'to start onboarding'
  return [
    'Kaka lead from the WhatsApp demo',
    `Name: ${l.name ?? '-'}`,
    `Shop type: ${shop}`,
    `City: ${l.city ?? '-'}`,
    `Wants: ${wants}`,
    `Agreed to follow-up: ${l.consent ? 'yes' : 'no, do not follow up'}`,
    `Language: ${effect.lang}`,
  ].join('\n')
}

async function applyEffects(db: SupabaseClient, args: KakaInboundArgs, effects: KakaEffect[]): Promise<void> {
  for (const effect of effects) {
    try {
      if (effect.type === 'lead') {
        await db.from('contact_notes').insert({
          contact_id: args.contactId,
          account_id: args.accountId,
          user_id: args.configOwnerUserId,
          note_text: leadNote(effect),
        })
        // Fill the contact's name only when WhatsApp gave us none.
        if (effect.lead.name) {
          await db
            .from('contacts')
            .update({ name: effect.lead.name })
            .eq('id', args.contactId)
            .eq('account_id', args.accountId)
            .or('name.is.null,name.eq.')
        }
      } else if (effect.type === 'handoff') {
        const reason = {
          asked_for_person: 'The shop owner asked to talk to a person.',
          call_requested: 'The shop owner booked a call. See the Kaka lead note.',
          too_many_turns: 'Long conversation today; Kaka passed it to the team.',
          unsure: 'Kaka could not answer a question.',
        }[effect.reason]
        await db
          .from('conversations')
          .update({ ai_handoff_summary: `Kaka: ${reason}` })
          .eq('id', args.conversationId)
          .eq('account_id', args.accountId)
      } else if (effect.type === 'opt_out' || effect.type === 'opt_in') {
        const optedOut = effect.type === 'opt_out'
        await db
          .from('contacts')
          .update({ opted_in: !optedOut, opted_out_at: optedOut ? new Date().toISOString() : null })
          .eq('id', args.contactId)
          .eq('account_id', args.accountId)
      }
    } catch (err) {
      console.warn(`[kaka] effect ${effect.type} failed:`, err instanceof Error ? err.message : err)
    }
  }
}

export async function handleKakaInbound(
  args: KakaInboundArgs,
  opts: { db?: SupabaseClient; now?: Date; env?: KakaEnv } = {},
): Promise<KakaOutcome> {
  const env = opts.env ?? process.env
  if (!kakaAllowsSender(args.contactPhone, env)) return 'skipped_sender'
  const mode = kakaMode(env)
  const db = opts.db ?? supabaseAdmin()
  try {
    // Live only: if a message automation is on, it would reply too, so Kaka
    // stays quiet rather than double-text the customer. Fails closed.
    if (mode === 'live') {
      let clashes: string[] = []
      try {
        clashes = await activeMessageAutomations(db, args.accountId)
      } catch (err) {
        console.error('[kaka] could not check automations; standing down:', err instanceof Error ? err.message : err)
        return 'stood_down'
      }
      if (clashes.length > 0) {
        console.error(`[kaka] standing down: ${clashes.length} message automation(s) are on (${clashes.join(', ')}). Turn them off; see /api/kaka/preflight.`)
        return 'stood_down'
      }
    }
    const session = await loadKakaSession(db, args.accountId, args.contactId)
    const result = await nextTurn(session.state, args.input, {
      now: opts.now ?? new Date(),
      phone10: parseIndianMobile(args.contactPhone ?? ''),
      askAi: (q, lang) => askAi(db, args, q, lang),
    })

    const sent: OutMessage[] = []
    const transport =
      mode === 'live'
        ? liveTransport({
            accountId: args.accountId,
            userId: args.configOwnerUserId,
            conversationId: args.conversationId,
            contactId: args.contactId,
          })
        : mockTransport(sent)
    for (const message of result.messages) {
      await transport.send(message)
    }
    if (mode === 'mock' && sent.length > 0) {
      console.info('[kaka mock] would send', JSON.stringify(sent).slice(0, 2000))
    }

    const lead = result.effects.find((e): e is Extract<KakaEffect, { type: 'lead' }> => e.type === 'lead')
    const at = new Date().toISOString()
    await saveKakaSession(db, {
      accountId: args.accountId,
      contactId: args.contactId,
      state: result.state,
      lead: lead?.lead ?? null,
      mockOutbox:
        mode === 'mock'
          ? [...(session.mock_outbox ?? []), ...sent.map((message) => ({ at, message }))]
          : undefined,
    })
    await applyEffects(db, args, result.effects)
    return 'handled'
  } catch (err) {
    console.error('[kaka] turn failed:', err instanceof Error ? err.message : err)
    return 'failed'
  }
}

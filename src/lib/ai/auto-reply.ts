import { supabaseAdmin } from './admin-client'
import { creditStatus } from '@/lib/billing/credits'
import { loadAiConfig } from './config'
import { buildConversationContext } from './context'
import { retrieveKnowledge } from './knowledge'
import { loadBusinessGrounding } from './catalogue'
import { resolveProformaItems, sendAutoProforma } from './proforma'
import { generateReply } from './generate'
import { buildSystemPrompt, buildTurnReminder } from './defaults'
import { writeHandoverSummary } from './handover-summary'
import { buildHandoffSummary } from './handoff'
import { logAiUsage } from './usage'
import { latestUserMessage } from './query'
import {
  engineSendText,
  loadAccountMetaCredentials,
} from '@/lib/flows/meta-send'
import { sendTypingIndicator } from '@/lib/whatsapp/meta-api'
import {
  HOLDING_REPLY_WINDOW_MS,
  pickHoldingReply,
} from './handoff-reply'
import { checkRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

export type AutoReplyStatus =
  | 'disabled'
  | 'automation_active'
  | 'agent_assigned'
  | 'handed_off'
  | 'cap_reached'
  | 'no_context'
  | 'rate_limited'
  | 'provider_error'
  | 'empty_response'
  | 'newer_inbound'
  | 'claim_failed'
  | 'sent'
  | 'holding_sent'
  | 'proforma_sent'
  | 'out_of_credits'

interface DispatchArgs {
  /** Tenancy key — drives config, contact, and whatsapp_config lookups. */
  accountId: string
  conversationId: string
  contactId: string
  /** The account's WhatsApp config owner, used for the outbound send's
   *  audit columns (mirrors how the flow runner passes it through). */
  configOwnerUserId: string
  /** Meta's wamid of the customer message we're replying to. When set,
   *  a typing indicator (which also marks it read) is shown while the
   *  reply is generated. Optional so older callers keep working. */
  inboundMessageId?: string
}

/**
 * AI auto-reply for a freshly-arrived inbound message.
 *
 * Invoked from the WhatsApp webhook's `after()` block, only when no
 * deterministic flow consumed the message (flows win). Mirrors the flow
 * runner's contract: it owns its try/catch and NEVER throws — a failing
 * or slow LLM call must not affect the webhook's 200 to Meta.
 *
 * Eligibility gates (any → silent no-op):
 *   - AI off / auto-reply disabled for the account
 *   - a human agent is assigned (they own the thread)
 *   - auto-reply was disabled for this conversation (prior handoff)
 *   - the per-conversation reply cap is reached
 *   - there's nothing to reply to
 *
 * The 24h WhatsApp session window is inherently open here — we're
 * reacting to a customer message that just landed — so no separate
 * window check is needed.
 */
export async function dispatchInboundToAiReply(
  args: DispatchArgs,
): Promise<void> {
  const {
    accountId,
    conversationId,
    contactId,
    configOwnerUserId,
    inboundMessageId,
  } = args

  // Records why this inbound did or did not get a reply, for Settings > AI.
  // Strictly best-effort: it must never throw or change the outcome.
  const record = async (
    status: AutoReplyStatus,
    error?: string,
  ): Promise<void> => {
    try {
      const { error: writeErr } = await supabaseAdmin()
        .from('ai_configs')
        .update({
          last_autoreply_status: status,
          last_autoreply_error: error ? error.slice(0, 300) : null,
          last_autoreply_at: new Date().toISOString(),
        })
        .eq('account_id', accountId)
      if (writeErr) console.warn('[ai auto-reply] status write failed:', writeErr.message)
      // Same outcome on the chat itself (migration 070), so the inbox can
      // show it per conversation.
      const { error: convWriteErr } = await supabaseAdmin()
        .from('conversations')
        .update({
          last_autoreply_status: status,
          last_autoreply_error: error ? error.slice(0, 300) : null,
          last_autoreply_at: new Date().toISOString(),
        })
        .eq('id', conversationId)
      if (convWriteErr) {
        console.warn('[ai auto-reply] chat status write failed (migration 070 applied?):', convWriteErr.message)
      }
    } catch (err) {
      console.warn('[ai auto-reply] status write threw:', err)
    }
  }

  try {
    const db = supabaseAdmin()

    const config = await loadAiConfig(db, accountId)
    if (!config || !config.autoReplyEnabled) {
      await record('disabled')
      return
    }

    // AI auto-replies pause at a zero credit balance (staff can still
    // reply by hand). Fails open on a lookup error.
    if ((await creditStatus(db, accountId)).outOfCredits) {
      await record('out_of_credits')
      return
    }

    // Deterministic, user-configured responders win over the LLM — the
    // caller already excludes messages a Flow consumed. Message-level
    // automations (`new_message_received` / `keyword_match`) are
    // dispatched independently for this same inbound and may send their
    // own reply, so if the account has any active one we stand down to
    // avoid double-texting the customer. (Relationship triggers like
    // `first_inbound_message` don't count — they're not per-message
    // auto-responders.)
    const { data: autoResponders } = await db
      .from('automations')
      .select('id')
      .eq('account_id', accountId)
      .eq('is_active', true)
      .in('trigger_type', ['new_message_received', 'keyword_match'])
      .limit(1)
    if (autoResponders && autoResponders.length > 0) {
      await record('automation_active')
      return
    }

    const { data: conv, error: convErr } = await db
      .from('conversations')
      .select('assigned_agent_id, ai_autoreply_disabled, ai_reply_count')
      .eq('id', conversationId)
      .maybeSingle()
    if (convErr || !conv) {
      await record('no_context', convErr?.message)
      return
    }
    if (conv.assigned_agent_id) {
      await record('agent_assigned') // a human owns this thread
      return
    }
    if (conv.ai_autoreply_disabled) {
      await record('handed_off') // handed off / turned off here
      return
    }
    // Cheap early-out; the authoritative cap check is the atomic claim
    // below (this read can race a concurrent inbound).
    if (conv.ai_reply_count >= config.autoReplyMaxPerConversation) {
      await record('cap_reached')
      return
    }

    const messages = await buildConversationContext(db, conversationId)
    if (messages.length === 0) {
      await record('no_context')
      return
    }

    // Account-wide throttle on the shared BYO key. The per-conversation
    // cap bounds one thread; this bounds a burst across many threads (a
    // marketing blast landing 200 replies at once) so we never run the
    // owner's key past the provider's rate limit. Over the limit → skip
    // the auto-reply; the inbound still sits in the inbox for a human.
    const acctLimit = await checkRateLimit(
      `ai-autoreply:${accountId}`,
      RATE_LIMITS.aiAutoReplyAccount,
    )
    if (!acctLimit.success) {
      console.warn(
        `[ai auto-reply] account ${accountId} hit the per-account rate limit — skipping this inbound.`,
      )
      await record('rate_limited')
      return
    }

    // Every gate has passed — we're committed to attempting a reply, so
    // show the customer "typing…" (and mark their message read) while the
    // retrieval + LLM round trips run. Meta clears the indicator after
    // 25 s or when our reply lands, whichever is first, so there's
    // nothing to undo on the handoff / no-text path. Strictly
    // best-effort: a failed indicator must never cost us the reply.
    if (inboundMessageId) {
      await showTypingIndicator(db, accountId, inboundMessageId)
    }

    // Ground the reply in the account's knowledge base and product list
    // (both best-effort; fetched in parallel).
    const [knowledge, grounding] = await Promise.all([
      retrieveKnowledge(db, accountId, config, latestUserMessage(messages)),
      loadBusinessGrounding(db, accountId),
    ])

    // Proformas can only be priced from a catalogue, so they're offered
    // only when the business has products.
    const proformaEnabled = grounding.catalogue.products.length > 0
    const systemPrompt = buildSystemPrompt({
      userPrompt: config.systemPrompt,
      mode: 'auto_reply',
      knowledge,
      catalogue: grounding.catalogueText,
      businessName: grounding.businessName,
      proforma: proformaEnabled,
    })
    const reminder = buildTurnReminder({
      businessName: grounding.businessName,
      hasCatalogue: grounding.catalogueText.length > 0,
      proforma: proformaEnabled,
    })

    let generated: Awaited<ReturnType<typeof generateReply>>
    try {
      generated = await generateReply({ config, systemPrompt, messages, reminder })
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      const code = (err as { code?: string } | null)?.code
      console.error('[ai auto-reply] provider call failed:', message)
      await record(code === 'empty_response' ? 'empty_response' : 'provider_error', message)
      return
    }
    const { text, usage } = generated
    let { handoff } = generated
    // A proforma request is priced from the catalogue here; a code that
    // matches no product goes to a human rather than being guessed.
    let proformaItems: ReturnType<typeof resolveProformaItems> = null
    if (generated.proforma) {
      proformaItems = proformaEnabled
        ? resolveProformaItems(grounding.catalogue, generated.proforma)
        : null
      if (!proformaItems) handoff = true
    }

    // Record token spend on the account's BYO key. Awaited: this runs inside
    // after(), where a floating promise can be cut off when the function
    // freezes. `logAiUsage` swallows its own errors. Logged regardless of
    // handoff — the provider call happened either way.
    await logAiUsage(db, {
      accountId,
      conversationId,
      mode: 'auto_reply',
      provider: config.provider,
      model: config.model,
      usage,
    })

    // Flag the chat for a human and (throttled) tell the customer someone
    // will reply. Used when the model hands off, and when an automatic
    // proforma could not be sent (`failure` says why).
    const handOff = async (failure?: string): Promise<void> => {
      // The model can't (or shouldn't) answer. This is NOT a permanent
      // pause: we flag the chat for a human (summary, plus assignment when a
      // handoff agent is set) and tell the customer someone will reply, then
      // keep the bot on so the next message gets another try. The bot pauses
      // only when a human takes over (Take over, or an assigned agent).
      const summary = buildHandoffSummary({
        messages,
        replyCount: conv.ai_reply_count ?? 0,
      })
      await db
        .from('conversations')
        .update({ ai_handoff_summary: summary })
        .eq('id', conversationId)
      // Only set the assignee when a target is configured AND the thread
      // isn't already owned — never stomp an existing human assignment.
      if (config.handoffAgentId) {
        await db
          .from('conversations')
          .update({ assigned_agent_id: config.handoffAgentId })
          .eq('id', conversationId)
          .is('assigned_agent_id', null)
      }
      const sentHolding = await sendHoldingReply({
        db,
        accountId,
        conversationId,
        contactId,
        configOwnerUserId,
        maxReplies: config.autoReplyMaxPerConversation,
        latestText: latestUserMessage(messages),
      })
      await record(
        sentHolding ? 'holding_sent' : text || failure ? 'handed_off' : 'empty_response',
        failure,
      )
      // A short wants / tried / missing summary for whoever picks the chat
      // up. Last, so the customer's holding reply is never held up by it.
      await writeHandoverSummary({ db, accountId, conversationId, config, messages })
    }

    if (handoff || (!text && !proformaItems)) {
      await handOff(
        generated.proformaInvalid
          ? 'The AI asked for a proforma in an unreadable form'
          : generated.proforma && !proformaItems
            ? 'The AI asked for a proforma with a product that is not in the catalogue'
            : undefined,
      )
      return
    }

    if (
      inboundMessageId &&
      (await hasNewerInbound(db, conversationId, inboundMessageId))
    ) {
      await record('newer_inbound')
      return
    }

    // Atomically claim a reply slot: the cap check + increment happen in
    // one UPDATE, so concurrent inbounds can never overshoot the cap. If
    // another inbound just took the last slot, `claimed` is false and we
    // skip the send. (We consume a slot slightly before the send lands —
    // fail-safe: under-reply rather than over-reply.)
    const { data: claimed, error: claimErr } = await db.rpc(
      'claim_ai_reply_slot',
      {
        conversation_id: conversationId,
        max_replies: config.autoReplyMaxPerConversation,
      },
    )
    if (claimErr) {
      // A real error here (vs. losing the cap race) is almost always a
      // deploy issue — e.g. `claim_ai_reply_slot` not EXECUTE-able by the
      // service role, or the migration not applied. Log it loudly: a
      // silent return makes "auto-reply never fires" undiagnosable.
      console.error('[ai auto-reply] claim_ai_reply_slot failed:', claimErr)
      await record('claim_failed', claimErr.message)
      return
    }
    if (claimed !== true) {
      await record('claim_failed')
      return
    }

    if (proformaItems) {
      try {
        const result = await sendAutoProforma({
          db,
          accountId,
          conversationId,
          contactId,
          configOwnerUserId,
          items: proformaItems,
        })
        if (result.sent) {
          await record('proforma_sent')
          return
        }
        await handOff(`Proforma ${result.invoiceNumber} was created but not sent: ${result.sendError?.message ?? 'unknown error'}`)
      } catch (err) {
        console.error('[ai auto-reply] automatic proforma failed:', err)
        await handOff(`Automatic proforma failed: ${err instanceof Error ? err.message : String(err)}`)
      }
      return
    }

    await engineSendText({
      accountId,
      userId: configOwnerUserId,
      conversationId,
      contactId,
      text,
      aiGenerated: true,
    })
    await record('sent')
  } catch (err) {
    console.error('[ai auto-reply] dispatch failed:', err)
    await record('provider_error', err instanceof Error ? err.message : String(err))
  }
}

async function hasNewerInbound(
  db: ReturnType<typeof supabaseAdmin>,
  conversationId: string,
  inboundMessageId: string,
): Promise<boolean> {
  const { data, error } = await db
    .from('messages')
    .select('message_id')
    .eq('conversation_id', conversationId)
    .eq('sender_type', 'customer')
    .order('created_at', { ascending: false })
    .limit(1)
  if (error || !data || data.length === 0) return false
  return data[0].message_id !== inboundMessageId
}

/**
 * Best-effort "typing…" for the inbound we're about to answer. Swallows
 * every failure (no WhatsApp config, bad token, Meta 4xx) with a warning
 * — the indicator is cosmetic, the reply is not.
 */
async function showTypingIndicator(
  db: ReturnType<typeof supabaseAdmin>,
  accountId: string,
  inboundMessageId: string,
): Promise<void> {
  try {
    const { phoneNumberId, accessToken } = await loadAccountMetaCredentials(
      db,
      accountId,
    )
    await sendTypingIndicator({
      phoneNumberId,
      accessToken,
      messageId: inboundMessageId,
    })
  } catch (err) {
    console.warn('[ai auto-reply] typing indicator failed (continuing):', err)
  }
}

/**
 * Send the handoff holding reply, at most once per window per chat, and
 * count it as an AI reply. Returns true when a message was sent. Never
 * throws; on any failure the customer simply gets no holding reply.
 */
async function sendHoldingReply(args: {
  db: ReturnType<typeof supabaseAdmin>
  accountId: string
  conversationId: string
  contactId: string
  configOwnerUserId: string
  maxReplies: number
  latestText: string
}): Promise<boolean> {
  const { db, accountId, conversationId, contactId, configOwnerUserId, maxReplies, latestText } = args
  try {
    // Atomic throttle: only one concurrent caller can move the timestamp.
    const cutoff = new Date(Date.now() - HOLDING_REPLY_WINDOW_MS).toISOString()
    const { data: won, error: throttleErr } = await db
      .from('conversations')
      .update({ ai_handoff_notified_at: new Date().toISOString() })
      .eq('id', conversationId)
      .or(`ai_handoff_notified_at.is.null,ai_handoff_notified_at.lt.${cutoff}`)
      .select('id')
    if (throttleErr) {
      console.error('[ai auto-reply] holding-reply throttle failed (migration 069 applied?):', throttleErr)
      return false
    }
    if (!won || won.length === 0) return false

    // Optional account-level wording and the contact's language. Tolerant:
    // a missing column just means the default text.
    let custom: string | null = null
    try {
      const { data } = await db
        .from('ai_configs')
        .select('handoff_message')
        .eq('account_id', accountId)
        .maybeSingle()
      custom = (data as { handoff_message?: string | null } | null)?.handoff_message ?? null
    } catch {
      custom = null
    }
    let language: string | null = null
    try {
      const { data } = await db.from('contacts').select('language').eq('id', contactId).maybeSingle()
      language = (data as { language?: string | null } | null)?.language ?? null
    } catch {
      language = null
    }

    const { data: claimed, error: claimErr } = await db.rpc('claim_ai_reply_slot', {
      conversation_id: conversationId,
      max_replies: maxReplies,
    })
    if (claimErr || claimed !== true) return false

    await engineSendText({
      accountId,
      userId: configOwnerUserId,
      conversationId,
      contactId,
      text: pickHoldingReply({ custom, contactLanguage: language, latestText }),
      aiGenerated: true,
    })
    return true
  } catch (err) {
    console.error('[ai auto-reply] holding reply failed:', err)
    return false
  }
}

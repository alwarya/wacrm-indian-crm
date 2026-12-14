import { NextResponse, after } from 'next/server'
import type { AutomationTriggerType } from '@/types'
import {
  GET as liveWebhookGet,
  POST as liveWebhookPost,
} from '@/app/api/whatsapp/webhook/route'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { DEMO_ACCOUNT_ID, DEMO_OWNER_ID } from '@/lib/demo/mode'
import { recordActivity, getDemoDb, persistDemoDb } from '@/lib/demo/db'
import { createDemoServerClient } from '@/lib/demo/server-client'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { runAutomationsForTrigger } from '@/lib/automations/engine'
import { isWithinTimeWindow } from '@/lib/automations/time-of-day'
import { verifyMetaWebhookSignature } from '@/lib/whatsapp/webhook-signature'
import { applyLeadSource, type MetaReferral } from '@/lib/leads/lead-source'
import {
  applyOptChanges,
  extractOptChanges,
  OPT_IN_REGEX,
  OPT_OUT_REGEX,
} from '@/lib/whatsapp/opt-status'
import {
  normalizePhone,
  parseIndianOrInternationalPhone,
} from '@/lib/whatsapp/phone-utils'


// after() work (flows, AI auto-reply) is bounded by this route's own limit; it
// is not inherited from the handler it wraps.
export const maxDuration = 60

interface ExtractedInbound {
  from: string
  name?: string
  text: string
  metaMessageId?: string
  simulateAfterHours?: boolean
  referral?: MetaReferral
}

function extractInboundMessages(body: Record<string, unknown>): ExtractedInbound[] {
  // 1. Direct simulator / Demo API format: { from, name?, text, simulate_after_hours? }
  if (typeof body.from === 'string' && typeof body.text === 'string') {
    return [
      {
        from: body.from,
        name: typeof body.name === 'string' ? body.name : undefined,
        text: body.text,
        simulateAfterHours: Boolean(body.simulate_after_hours),
      },
    ]
  }

  // 2. Official Meta Cloud API webhook payload
  const out: ExtractedInbound[] = []
  const entries = Array.isArray(body.entry) ? body.entry : []
  for (const entry of entries as Array<Record<string, unknown>>) {
    const changes = Array.isArray(entry.changes) ? entry.changes : []
    for (const change of changes as Array<Record<string, unknown>>) {
      const value = (change.value ?? {}) as Record<string, unknown>
      const contacts = Array.isArray(value.contacts)
        ? (value.contacts as Array<Record<string, unknown>>)
        : []
      const profileName = (contacts[0]?.profile as { name?: string } | undefined)?.name
      const messages = Array.isArray(value.messages)
        ? (value.messages as Array<Record<string, unknown>>)
        : []
      for (const msg of messages) {
        const from = typeof msg.from === 'string' ? msg.from : ''
        const textBody =
          (msg.text as { body?: string } | undefined)?.body ??
          (msg.interactive as { button_reply?: { title?: string }; list_reply?: { title?: string } } | undefined)?.button_reply?.title ??
          (msg.interactive as { list_reply?: { title?: string } } | undefined)?.list_reply?.title ??
          `[${String(msg.type ?? 'message')}]`
        if (from) {
          out.push({
            from,
            name: profileName,
            text: textBody,
            metaMessageId: typeof msg.id === 'string' ? msg.id : undefined,
            referral:
              msg.referral && typeof msg.referral === 'object'
                ? (msg.referral as MetaReferral)
                : undefined,
            simulateAfterHours: Boolean(body.simulate_after_hours),
          })
        }
      }
    }
  }
  return out
}

async function applyDemoStatusUpdates(body: Record<string, unknown>) {
  const entries = Array.isArray(body.entry) ? body.entry : []
  const demo = createDemoServerClient()
  for (const entry of entries as Array<Record<string, unknown>>) {
    const changes = Array.isArray(entry.changes) ? entry.changes : []
    for (const change of changes as Array<Record<string, unknown>>) {
      const value = (change.value ?? {}) as Record<string, unknown>
      const statuses = Array.isArray(value.statuses)
        ? (value.statuses as Array<Record<string, unknown>>)
        : []
      for (const st of statuses) {
        const msgId = typeof st.id === 'string' ? st.id : ''
        const nextStatus = typeof st.status === 'string' ? st.status : ''
        if (!msgId || !['sent', 'delivered', 'read', 'failed'].includes(nextStatus)) {
          continue
        }
        await demo.from('messages').update({ status: nextStatus }).eq('message_id', msgId)
        const now = new Date().toISOString()
        await demo
          .from('broadcast_recipients')
          .update({
            status: nextStatus,
            ...(nextStatus === 'delivered' ? { delivered_at: now } : {}),
            ...(nextStatus === 'read' ? { delivered_at: now, read_at: now } : {}),
          })
          .eq('whatsapp_message_id', msgId)
      }
    }
  }
}

export async function GET(request: Request) {
  if (!(await isDemoModeServer())) {
    return liveWebhookGet(request)
  }

  const url = new URL(request.url)
  const mode = url.searchParams.get('hub.mode')
  const token = url.searchParams.get('hub.verify_token')
  const challenge = url.searchParams.get('hub.challenge') ?? ''

  if (mode === 'subscribe') {
    const demoDb = getDemoDb()
    const cfg = demoDb.whatsapp_config[0] as { verify_token?: string } | undefined
    // Only the token this demo workspace configured. No missing-token or
    // public default fallback: those let anyone complete a subscribe.
    const expected = cfg?.verify_token
    if (expected && token && token === expected) {
      return new NextResponse(challenge, { status: 200 })
    }
    return NextResponse.json({ error: 'Verify token mismatch' }, { status: 403 })
  }

  return NextResponse.json({
    ok: true,
    endpoint: '/api/webhook/whatsapp',
    mode: 'demo',
    supportedEvents: ['messages', 'statuses', 'opt_out_STOP', 'opt_in_START'],
  })
}

export async function POST(request: Request) {
  const rawBody = await request.text()

  if (!(await isDemoModeServer())) {
    // Opt-out / opt-in changes are applied ONLY for requests carrying a valid
    // Meta signature, and only to the business that owns the receiving
    // phone_number_id. Unsigned requests fall through to liveWebhookPost,
    // which rejects them with 401.
    if (verifyMetaWebhookSignature(rawBody, request.headers.get('x-hub-signature-256'))) {
      let parsedLive: Record<string, unknown> | null = null
      try {
        parsedLive = JSON.parse(rawBody) as Record<string, unknown>
      } catch {
        parsedLive = null
      }
      const optChanges = parsedLive ? extractOptChanges(parsedLive) : []
      if (optChanges.length > 0) {
        after(async () => {
          try {
            await applyOptChanges(supabaseAdmin(), optChanges)
          } catch (error) {
            console.error('[webhook] opt-in/out update failed:', error)
          }
        })
      }
    }
    const forwarded = new Request(request.url, {
      method: 'POST',
      headers: request.headers,
      body: rawBody,
    })
    return liveWebhookPost(forwarded)
  }

  // Demo Mode webhook simulation + Meta Cloud API payload processor
  let body: Record<string, unknown>
  try {
    body = JSON.parse(rawBody || '{}') as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  await applyDemoStatusUpdates(body)
  const inbound = extractInboundMessages(body)

  if (inbound.length === 0) {
    return NextResponse.json({ ok: true, mode: 'demo', processedMessages: 0 })
  }

  const demo = createDemoServerClient()
  const demoDb = getDemoDb()
  const acct = (demoDb.accounts[0] ?? {}) as {
    id?: string
    owner_user_id?: string
    timezone?: string
    business_hours_start?: string
    business_hours_end?: string
  }
  const accountId = acct.id ?? DEMO_ACCOUNT_ID
  const ownerUserId = acct.owner_user_id ?? DEMO_OWNER_ID

  const results: Array<{
    contactId: string
    conversationId: string
    messageId: string
    isNewContact: boolean
    optedOut: boolean
    triggersDispatched: AutomationTriggerType[]
  }> = []

  for (const item of inbound) {
    const parsedPhone = parseIndianOrInternationalPhone(item.from)
    const fallbackDigits = normalizePhone(item.from)
    const e164 = parsedPhone.ok
      ? parsedPhone.e164
      : fallbackDigits
        ? `+${fallbackDigits}`
        : ''
    const normDigits = parsedPhone.ok ? parsedPhone.digits : fallbackDigits

    if (!e164 || !normDigits) continue

    const now = new Date().toISOString()
    const { data: existingContact } = await demo
      .from('contacts')
      .select('*')
      .eq('account_id', accountId)
      .eq('phone_normalized', normDigits)
      .maybeSingle()

    let contact = existingContact as Record<string, unknown> | null
    let isNewContact = false

    if (!contact) {
      const { data: created, error: createErr } = await demo
        .from('contacts')
        .insert({
          account_id: accountId,
          user_id: ownerUserId,
          name: item.name?.trim() || e164,
          phone: e164,
          source: 'whatsapp',
          language: /bhaiya|kab|hai|karna|kya/i.test(item.text) ? 'Hinglish' : 'English',
          lifecycle_stage: 'lead',
          opted_in: true,
          last_contacted_at: now,
        })
        .select()
        .single()
      if (createErr || !created) continue
      contact = created as Record<string, unknown>
      isNewContact = true
      recordActivity(getDemoDb(), {
        accountId,
        entityType: 'contact',
        entityId: String(contact.id),
        action: 'contact_created_whatsapp',
        summary: `New WhatsApp lead "${String(contact.name)}" (${e164}) added via Cloud API webhook`,
        metadata: { contact_id: contact.id },
      })
    } else {
      await demo
        .from('contacts')
        .update({ last_contacted_at: now })
        .eq('id', contact.id)
    }

    // First-touch lead source: `#code` in the text (QR / link) or an ad referral.
    await applyLeadSource(demo, accountId, contact as { id: string }, {
      text: item.text,
      referral: item.referral,
    })

    const contactId = String(contact.id)

    // Find or open conversation
    const { data: existingConv } = await demo
      .from('conversations')
      .select('*')
      .eq('account_id', accountId)
      .eq('contact_id', contactId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    let conversation = existingConv as Record<string, unknown> | null
    if (!conversation) {
      const { data: createdConv } = await demo
        .from('conversations')
        .insert({
          account_id: accountId,
          user_id: ownerUserId,
          contact_id: contactId,
          status: 'open',
          is_archived: false,
          unread_count: 0,
          last_message_text: item.text,
          last_message_at: now,
          last_inbound_at: now,
        })
        .select()
        .single()
      conversation = createdConv as Record<string, unknown> | null
    } else if (conversation.status === 'closed' || conversation.is_archived) {
      await demo
        .from('conversations')
        .update({ status: 'open', is_archived: false })
        .eq('id', conversation.id)
    }

    if (!conversation) continue
    const conversationId = String(conversation.id)

    const { data: msgRow } = await demo
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender_type: 'customer',
        content_type: 'text',
        content_text: item.text,
        message_id: item.metaMessageId || `wamid.demo.in.${crypto.randomUUID()}`,
        status: 'delivered',
        is_internal: false,
      })
      .select('id')
      .single()

    await demo.rpc('bump_conversation_on_inbound', {
      p_conversation_id: conversationId,
      p_last_message_text: item.text,
    })

    recordActivity(getDemoDb(), {
      accountId,
      entityType: 'message',
      entityId: String(msgRow?.id ?? conversationId),
      action: 'inbound_whatsapp',
      summary: `WhatsApp message from ${String(contact.name || e164)}: "${item.text.slice(0, 70)}"`,
      metadata: { contact_id: contactId, conversation_id: conversationId },
    })

    const trimmed = item.text.trim()
    const triggersDispatched: AutomationTriggerType[] = []

    if (OPT_OUT_REGEX.test(trimmed)) {
      await demo
        .from('contacts')
        .update({ opted_in: false, opted_out_at: now })
        .eq('id', contactId)
      await demo.from('messages').insert({
        conversation_id: conversationId,
        sender_type: 'bot',
        content_type: 'text',
        content_text:
          'You have been opted out of promotional broadcasts. Reply START anytime to re-subscribe.',
        message_id: `wamid.demo.optout.${crypto.randomUUID()}`,
        status: 'sent',
      })
      recordActivity(getDemoDb(), {
        accountId,
        entityType: 'contact',
        entityId: contactId,
        action: 'contact_opted_out',
        summary: `${String(contact.name || e164)} opted out via WhatsApp STOP keyword`,
        metadata: { contact_id: contactId },
      })
      persistDemoDb()
      results.push({
        contactId,
        conversationId,
        messageId: String(msgRow?.id ?? ''),
        isNewContact,
        optedOut: true,
        triggersDispatched,
      })
      continue
    }

    if (OPT_IN_REGEX.test(trimmed)) {
      await demo
        .from('contacts')
        .update({ opted_in: true, opted_out_at: null })
        .eq('id', contactId)
      recordActivity(getDemoDb(), {
        accountId,
        entityType: 'contact',
        entityId: contactId,
        action: 'contact_opted_in',
        summary: `${String(contact.name || e164)} opted back in via WhatsApp START keyword`,
        metadata: { contact_id: contactId },
      })
    }

    const startHr = acct.business_hours_start || '09:00'
    const endHr = acct.business_hours_end || '20:00'
    const tz = acct.timezone || 'Asia/Kolkata'
    const isAfterHours =
      Boolean(item.simulateAfterHours) ||
      !isWithinTimeWindow(`${startHr}-${endHr}`, new Date(), tz)

    if (isNewContact) {
      triggersDispatched.push('new_contact_created', 'first_inbound_message')
    }
    triggersDispatched.push('keyword_match', 'new_message_received')
    if (isAfterHours) {
      triggersDispatched.push('after_hours')
    }

    for (const triggerType of triggersDispatched) {
      await runAutomationsForTrigger({
        accountId,
        triggerType,
        contactId,
        context: {
          message_text: item.text,
          conversation_id: conversationId,
          is_after_hours: isAfterHours,
        },
      })
    }

    persistDemoDb()
    results.push({
      contactId,
      conversationId,
      messageId: String(msgRow?.id ?? ''),
      isNewContact,
      optedOut: false,
      triggersDispatched,
    })
  }

  return NextResponse.json({
    ok: true,
    mode: 'demo',
    processedMessages: results.length,
    results,
  })
}

/**
 * WhatsApp Business app "coexistence" webhooks.
 *
 * A shop that connects through Embedded Signup with `mode=business_app`
 * keeps using the WhatsApp Business app on its phone while the same
 * number works in FolloUp. Meta then sends three extra webhook fields
 * for that number, none of which look like an ordinary `messages`
 * delivery:
 *
 *   - `smb_message_echoes`: a message the shop typed in the app on its
 *     phone. Stored as an outbound (agent) message so the FolloUp inbox
 *     shows both sides of the chat.
 *   - `smb_app_state_sync`: the app's contacts, sent once after
 *     onboarding and again when the shop adds one. `add` creates the
 *     contact (or fills a blank name); `remove` is ignored, because
 *     taking a number out of the phone's address book is no reason to
 *     delete a CRM contact and its history.
 *   - `history`: up to 180 days of past chats, sent once after
 *     onboarding in chunks. Stored as read, past messages: no unread
 *     bump, no automations, no AI reply, no public webhooks.
 *
 * Docs: https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
 *
 * Contact / conversation creation and media handling live in the
 * webhook route; it passes them in as `deps` so this module stays
 * testable without a database.
 */

import { normalizePhone } from './phone-utils'
import { resolveInboundIdentity, type WaIdentity } from './wa-identity'

export const COEXISTENCE_FIELDS = [
  'smb_message_echoes',
  'smb_app_state_sync',
  'history',
] as const
export type CoexistenceField = (typeof COEXISTENCE_FIELDS)[number]

export function isCoexistenceField(field: string | undefined): field is CoexistenceField {
  return (COEXISTENCE_FIELDS as readonly string[]).includes(field ?? '')
}

/** A message as Meta puts it in an echo or a history thread. */
export interface CoexistenceMessage {
  id?: string
  from?: string
  from_user_id?: string
  to?: string
  to_user_id?: string
  timestamp?: string
  type?: string
  text?: { body?: string }
  image?: { id?: string; mime_type?: string; caption?: string }
  video?: { id?: string; mime_type?: string; caption?: string }
  document?: { id?: string; mime_type?: string; filename?: string; caption?: string }
  audio?: { id?: string; mime_type?: string }
  sticker?: { id?: string; mime_type?: string }
  location?: { latitude?: number; longitude?: number; name?: string; address?: string }
  history_context?: { status?: string }
}

export interface CoexistenceValue {
  messaging_product?: string
  metadata?: { display_phone_number?: string; phone_number_id?: string }
  message_echoes?: CoexistenceMessage[]
  state_sync?: Array<{
    type?: string
    action?: string
    contact?: {
      full_name?: string
      first_name?: string
      phone_number?: string
      user_id?: string
      parent_user_id?: string
      username?: string
    }
    metadata?: { timestamp?: string }
  }>
  history?: Array<{
    metadata?: { phase?: number; chunk_order?: number; progress?: number }
    threads?: Array<{
      id?: string
      context?: { wa_id?: string; user_id?: string; parent_user_id?: string; username?: string }
      messages?: CoexistenceMessage[]
    }>
    errors?: Array<{ code?: number; title?: string }>
  }>
}

/** What the coexistence handlers need from the webhook route. */
export interface CoexistenceDeps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  db: any
  /** The whatsapp_config row that owns this phone_number_id, or null. */
  resolveConfig(phoneNumberId: string): Promise<{
    accountId: string
    userId: string
    accessToken: string
    mirrorMedia: boolean
  } | null>
  findOrCreateContact(
    accountId: string,
    userId: string,
    identity: WaIdentity,
  ): Promise<{ contact: { id: string; name?: string | null; phone?: string | null }; wasCreated: boolean } | null>
  findOrCreateConversation(
    accountId: string,
    userId: string,
    contactId: string,
  ): Promise<{
    conversation: { id: string; last_message_at?: string | null }
    created: boolean
  } | null>
  /** Media / text extraction shared with inbound messages. */
  parseContent(
    message: CoexistenceMessage,
    accessToken: string,
    mirror: { accountId: string } | null,
  ): Promise<{ contentText: string | null; mediaUrl: string | null; mediaType: string | null }>
}

const STORED_CONTENT_TYPES = new Set(['text', 'image', 'document', 'audio', 'video', 'location'])

/** messages.content_type for a coexistence message (CHECK-constraint safe). */
export function coexistenceContentType(type: string | undefined): string {
  if (type && STORED_CONTENT_TYPES.has(type)) return type
  if (type === 'sticker') return 'image'
  return 'text'
}

/** Meta's history_context.status as a messages.status value. */
export function historyStatus(status: string | undefined, outbound: boolean): string {
  switch (status) {
    case 'read':
    case 'played':
      return 'read'
    case 'delivered':
      return 'delivered'
    case 'error':
      return outbound ? 'failed' : 'delivered'
    case 'sent':
    case 'pending':
      return outbound ? 'sent' : 'delivered'
    default:
      return outbound ? 'sent' : 'delivered'
  }
}

/** Meta's unix-seconds timestamp as ISO, or null. */
export function coexistenceTimestamp(ts: string | undefined): string | null {
  const seconds = Number.parseInt(ts ?? '', 10)
  return Number.isFinite(seconds) && seconds > 0 ? new Date(seconds * 1000).toISOString() : null
}

/**
 * True when the business sent this message. Echoes always carry `to`;
 * in history the business's messages are `from` its own number.
 */
export function isFromBusiness(message: CoexistenceMessage, businessNumber: string | undefined): boolean {
  if (message.to || message.to_user_id) return true
  const biz = normalizePhone(businessNumber ?? '')
  return !!biz && normalizePhone(message.from ?? '') === biz
}

/** Text for a message whose content isn't stored (history placeholders etc.). */
export function placeholderText(message: CoexistenceMessage): string | null {
  switch (message.type) {
    case 'text':
      return message.text?.body ?? null
    case 'media_placeholder':
      return '[Media]'
    case 'image':
    case 'video':
    case 'document':
      return message[message.type]?.caption || '[Media]'
    case 'location': {
      const l = message.location
      return l ? [l.name, l.address].filter(Boolean).join(', ') || '[Location]' : '[Location]'
    }
    default:
      return message.type ? `[${message.type}]` : null
  }
}

/** Shorten a message for conversations.last_message_text. */
function previewText(contentText: string | null, type: string | undefined): string {
  return contentText || `[${type ?? 'message'}]`
}

/**
 * Move the conversation's summary forward when this message is newer
 * than what it shows. Never touches unread_count.
 */
async function touchConversation(
  deps: CoexistenceDeps,
  conversation: { id: string; last_message_at?: string | null },
  text: string,
  at: string,
) {
  const current = conversation.last_message_at ? Date.parse(conversation.last_message_at) : 0
  if (Number.isFinite(current) && current > Date.parse(at)) return
  const { error } = await deps.db
    .from('conversations')
    .update({ last_message_text: text, last_message_at: at, updated_at: new Date().toISOString() })
    .eq('id', conversation.id)
  if (error) console.error('[coexistence] conversation update failed:', error.message)
  else conversation.last_message_at = at
}

/** Route one coexistence change. Never throws. */
export async function handleCoexistenceChange(
  field: CoexistenceField,
  value: CoexistenceValue | undefined,
  deps: CoexistenceDeps,
): Promise<void> {
  try {
    const phoneNumberId = value?.metadata?.phone_number_id
    if (!value || !phoneNumberId) {
      // A declined history share arrives with errors only. Nothing to store.
      const err = value?.history?.find((h) => h.errors?.length)?.errors?.[0]
      if (err) console.info('[coexistence] history not shared:', err.code, err.title)
      return
    }
    const config = await deps.resolveConfig(phoneNumberId)
    if (!config) {
      console.error('[coexistence] no config for phone_number_id:', phoneNumberId)
      return
    }
    if (field === 'smb_message_echoes') {
      await handleEchoes(value, config, deps)
    } else if (field === 'smb_app_state_sync') {
      await handleContactSync(value, config, deps)
    } else {
      await handleHistory(value, config, deps)
    }
  } catch (err) {
    console.error(`[coexistence] ${field} failed:`, err instanceof Error ? err.message : err)
  }
}

type Config = NonNullable<Awaited<ReturnType<CoexistenceDeps['resolveConfig']>>>

/** Messages the shop typed in the WhatsApp Business app on its phone. */
async function handleEchoes(value: CoexistenceValue, config: Config, deps: CoexistenceDeps) {
  for (const echo of value.message_echoes ?? []) {
    if (!echo.id) continue
    const identity = resolveInboundIdentity({ from: echo.to, from_user_id: echo.to_user_id })
    if (!identity.phone && !identity.waUserId) continue

    const contactOutcome = await deps.findOrCreateContact(config.accountId, config.userId, identity)
    if (!contactOutcome) continue
    const conv = await deps.findOrCreateConversation(
      config.accountId,
      config.userId,
      contactOutcome.contact.id,
    )
    if (!conv) continue

    const parsed = await deps.parseContent(
      echo,
      config.accessToken,
      config.mirrorMedia ? { accountId: config.accountId } : null,
    )
    const contentText = parsed.contentText ?? placeholderText(echo)
    // A photo whose file couldn't be fetched is stored as text, so the
    // inbox shows the caption or "[Media]" instead of an empty bubble.
    let contentType = coexistenceContentType(echo.type)
    if (contentType !== 'text' && contentType !== 'location' && !parsed.mediaUrl) {
      contentType = 'text'
    }
    const createdAt = coexistenceTimestamp(echo.timestamp) ?? new Date().toISOString()

    // Idempotent on (conversation_id, message_id), like inbound messages:
    // Meta retries deliveries.
    const { data, error } = await deps.db
      .from('messages')
      .upsert(
        {
          conversation_id: conv.conversation.id,
          sender_type: 'agent',
          sender_id: null,
          content_type: contentType,
          content_text: contentText,
          media_url: parsed.mediaUrl,
          media_type: parsed.mediaType,
          message_id: echo.id,
          status: 'sent',
          created_at: createdAt,
        },
        { onConflict: 'conversation_id,message_id', ignoreDuplicates: true },
      )
      .select('id')
    if (error) {
      console.error('[coexistence] echo insert failed:', error.message)
      continue
    }
    if (!data || data.length === 0) continue
    await touchConversation(deps, conv.conversation, previewText(contentText, echo.type), createdAt)
  }
}

/** Contacts from the WhatsApp Business app's address book. */
async function handleContactSync(value: CoexistenceValue, config: Config, deps: CoexistenceDeps) {
  for (const item of value.state_sync ?? []) {
    if (item.type !== 'contact' || item.action !== 'add' || !item.contact) continue
    const c = item.contact
    const identity = resolveInboundIdentity(
      { from: c.phone_number, from_user_id: c.user_id, from_parent_user_id: c.parent_user_id },
      { profile: { name: c.full_name || c.first_name, username: c.username } },
    )
    if (!identity.phone && !identity.waUserId) continue
    await deps.findOrCreateContact(config.accountId, config.userId, identity)
  }
}

/** Past chats from the WhatsApp Business app. */
async function handleHistory(value: CoexistenceValue, config: Config, deps: CoexistenceDeps) {
  const businessNumber = value.metadata?.display_phone_number
  for (const chunk of value.history ?? []) {
    if (chunk.errors?.length) {
      console.info('[coexistence] history not shared:', chunk.errors[0]?.code, chunk.errors[0]?.title)
      continue
    }
    for (const thread of chunk.threads ?? []) {
      const messages = (thread.messages ?? []).filter((m) => m.id)
      if (messages.length === 0) continue
      const identity = resolveInboundIdentity(
        { from: thread.id ?? thread.context?.wa_id, from_user_id: thread.context?.user_id },
        { profile: { username: thread.context?.username }, parent_user_id: thread.context?.parent_user_id },
      )
      if (!identity.phone && !identity.waUserId) continue

      const contactOutcome = await deps.findOrCreateContact(config.accountId, config.userId, identity)
      if (!contactOutcome) continue
      const conv = await deps.findOrCreateConversation(
        config.accountId,
        config.userId,
        contactOutcome.contact.id,
      )
      if (!conv) continue

      // History media is a placeholder (Meta sends the file separately
      // and only for the last two weeks), so no media fetch here: one
      // batched insert per thread keeps a big sync inside the webhook's
      // time limit.
      const rows = messages.map((m) => {
        const outbound = isFromBusiness(m, businessNumber)
        return {
          conversation_id: conv.conversation.id,
          sender_type: outbound ? 'agent' : 'customer',
          sender_id: null,
          // No file is fetched for history (see above), so every row is
          // text; a photo shows as "[Media]" rather than a broken image.
          content_type: 'text',
          content_text: placeholderText(m),
          message_id: m.id,
          status: historyStatus(m.history_context?.status, outbound),
          created_at: coexistenceTimestamp(m.timestamp) ?? new Date().toISOString(),
        }
      })
      const { error } = await deps.db
        .from('messages')
        .upsert(rows, { onConflict: 'conversation_id,message_id', ignoreDuplicates: true })
      if (error) {
        console.error('[coexistence] history insert failed:', error.message)
        continue
      }
      const newest = rows.reduce((a, b) => (a.created_at > b.created_at ? a : b))
      await touchConversation(
        deps,
        conv.conversation,
        previewText(newest.content_text, 'message'),
        newest.created_at,
      )
    }
  }
}

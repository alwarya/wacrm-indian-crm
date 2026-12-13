import type { SupabaseClient } from '@supabase/supabase-js'
import type { ChatMessage } from './types'
import { aiContextMessageLimit } from './defaults'

interface DbMessage {
  sender_type: 'customer' | 'agent' | 'bot'
  content_type?: string
  content_text: string | null
  media_type?: string | null
  /** Vision-model description of an inbound image (migration 071). */
  ai_media_description?: string | null
}

/** Label put in front of a transcribed voice note so the model knows the
 *  customer spoke rather than typed. */
export const VOICE_NOTE_PREFIX = '[Voice note] '

/** Label for an image the vision model described. */
export const IMAGE_PREFIX = '[Image] '

/** Stand-in for an image nobody could describe (no vision model, or the
 *  call failed), so the model knows a photo arrived and doesn't pretend
 *  to have seen it. */
export const IMAGE_NOT_VIEWED = '[Image — could not be viewed]'

const CONTENT_TYPES = ['text', 'audio', 'image']

/**
 * Fetch the last N messages of a conversation the model can read and map
 * them to the provider-neutral chat shape. Customer messages become
 * `user`; agent and bot messages become `assistant`.
 *
 *   - text: as typed.
 *   - audio: included when transcribed (the transcript is stored as
 *     `content_text`, see `transcribeInboundVoiceNote`), labelled.
 *   - image: the vision description (`ai_media_description`, see
 *     `describeInboundImage`) plus the customer's caption; an image with
 *     no description is still included, marked as not viewable.
 *
 * Other types (templates, interactive, documents) are excluded.
 *
 * Ordered oldest-first (chronological) so the transcript reads
 * naturally and the most recent customer message lands last.
 */
export async function buildConversationContext(
  db: SupabaseClient,
  conversationId: string,
  limit: number = aiContextMessageLimit(),
): Promise<ChatMessage[]> {
  const query = (columns: string) =>
    db
      .from('messages')
      .select(columns)
      .eq('conversation_id', conversationId)
      .in('content_type', CONTENT_TYPES)
      .order('created_at', { ascending: false })
      .limit(limit)

  let { data, error } = await query(
    'sender_type, content_type, content_text, media_type, ai_media_description',
  )
  if (error) {
    // Most likely migration 071 isn't applied yet: read without the
    // image descriptions rather than losing the auto-reply entirely.
    ;({ data, error } = await query('sender_type, content_type, content_text, media_type'))
  }
  if (error) throw error

  const rows = ((data ?? []) as unknown as DbMessage[]).reverse()
  const out: ChatMessage[] = []
  for (const m of rows) {
    const content = toModelText(m)
    if (!content) continue
    out.push({ role: m.sender_type === 'customer' ? 'user' : 'assistant', content })
  }
  return out
}

function toModelText(m: DbMessage): string | null {
  const text = m.content_text?.trim() || ''
  if (m.content_type === 'image') {
    const description = m.ai_media_description?.trim()
    // WhatsApp stickers are stored as images (webp) and never described;
    // they're decoration, not something the customer needs answered.
    if (!description && !text && isSticker(m)) return null
    const head = description ? `${IMAGE_PREFIX}${description}` : IMAGE_NOT_VIEWED
    return text ? `${head}\nCaption: ${text}` : head
  }
  if (!text) return null
  return m.content_type === 'audio' ? `${VOICE_NOTE_PREFIX}${text}` : text
}

function isSticker(m: DbMessage): boolean {
  return (m.media_type ?? '').split(';')[0].trim().toLowerCase() === 'image/webp'
}

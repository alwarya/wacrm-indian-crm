import type { SupabaseClient } from '@supabase/supabase-js'
import type { ChatMessage } from './types'
import { aiContextMessageLimit } from './defaults'

interface DbMessage {
  sender_type: 'customer' | 'agent' | 'bot'
  content_type?: string
  content_text: string | null
}

/** Label put in front of a transcribed voice note so the model knows the
 *  customer spoke rather than typed. */
export const VOICE_NOTE_PREFIX = '[Voice note] '

/**
 * Fetch the last N text messages of a conversation and map them to the
 * provider-neutral chat shape. Customer messages become `user`; agent
 * and bot messages become `assistant`. Voice notes are included when
 * they've been transcribed (the transcript is stored as `content_text`,
 * see `transcribeInboundVoiceNote`) and are labelled as such. Other
 * non-text messages (images, templates, interactive) are excluded.
 *
 * Ordered oldest-first (chronological) so the transcript reads
 * naturally and the most recent customer message lands last.
 */
export async function buildConversationContext(
  db: SupabaseClient,
  conversationId: string,
  limit: number = aiContextMessageLimit(),
): Promise<ChatMessage[]> {
  const { data, error } = await db
    .from('messages')
    .select('sender_type, content_type, content_text')
    .eq('conversation_id', conversationId)
    .in('content_type', ['text', 'audio'])
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error

  const rows = ((data ?? []) as DbMessage[]).reverse()
  return rows
    .filter((m) => m.content_text && m.content_text.trim())
    .map((m) => ({
      role: m.sender_type === 'customer' ? 'user' : 'assistant',
      content:
        m.content_type === 'audio'
          ? `${VOICE_NOTE_PREFIX}${m.content_text!.trim()}`
          : m.content_text!.trim(),
    }))
}

import type { SupabaseClient } from '@supabase/supabase-js'

// ============================================================
// Conversation-list preview for voice notes and photos.
//
// The webhook stores "[audio]" / "[image]" as a thread's last-message
// preview because the text isn't known yet. Once a voice note is
// transcribed or a photo described, the preview should say what the
// customer actually said, so the inbox list, deal cards and Start My
// Day read as words instead of "[audio]".
// ============================================================

export const PREVIEW_MAX_CHARS = 120

export function mediaPreviewText(kind: 'audio' | 'image', text: string): string | null {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return null
  const icon = kind === 'audio' ? '🎤' : '📷'
  const body =
    clean.length > PREVIEW_MAX_CHARS ? `${clean.slice(0, PREVIEW_MAX_CHARS - 1).trimEnd()}…` : clean
  return `${icon} ${body}`
}

/**
 * Replace the placeholder preview with the transcript / description, but
 * only while the placeholder is still the latest message — a newer
 * message must not be overwritten. Never throws.
 */
export async function updateMediaPreview(args: {
  db: SupabaseClient
  conversationId: string
  kind: 'audio' | 'image'
  text: string | null
}): Promise<void> {
  const { db, conversationId, kind, text } = args
  const preview = text ? mediaPreviewText(kind, text) : null
  if (!preview) return
  try {
    const { error } = await db
      .from('conversations')
      .update({ last_message_text: preview })
      .eq('id', conversationId)
      .eq('last_message_text', `[${kind}]`)
    if (error) console.warn('[inbox] media preview not updated:', error.message)
  } catch (err) {
    console.warn('[inbox] media preview not updated:', err instanceof Error ? err.message : err)
  }
}

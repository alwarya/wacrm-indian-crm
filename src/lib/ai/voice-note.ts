import { supabaseAdmin } from './admin-client'
import { loadAiConfig } from './config'
import { MAX_TRANSCRIPTION_BYTES, transcribeAudio, transcriptionTarget } from './transcribe'
import { downloadMedia, getMediaUrl } from '@/lib/whatsapp/meta-api'

/**
 * Transcribe an inbound WhatsApp voice note so the AI auto-reply can
 * answer it, and store the transcript as the message's `content_text`
 * (which is what puts it in the AI's conversation context).
 *
 * Only runs when the account has AI auto-reply on and a provider with
 * speech-to-text (Groq or OpenAI). Never throws: any failure returns
 * null and the voice note simply gets no AI reply, as before.
 */
export async function transcribeInboundVoiceNote(args: {
  accountId: string
  /** Our `messages.id` for the stored inbound row. */
  messageRowId: string
  /** Meta's media id for the audio. */
  mediaId: string
  /** The account's decrypted WhatsApp access token. */
  accessToken: string
}): Promise<string | null> {
  const { accountId, messageRowId, mediaId, accessToken } = args
  try {
    const db = supabaseAdmin()
    const config = await loadAiConfig(db, accountId)
    if (!config || !config.autoReplyEnabled || !transcriptionTarget(config)) {
      return null
    }

    const info = await getMediaUrl({ mediaId, accessToken })
    if (info.fileSize !== null && info.fileSize > MAX_TRANSCRIPTION_BYTES) {
      return null
    }
    const { buffer } = await downloadMedia({ downloadUrl: info.url, accessToken })

    const transcript = await transcribeAudio({
      config,
      audio: buffer,
      mimeType: info.mimeType,
    })
    if (!transcript) return null

    const { error } = await db
      .from('messages')
      .update({ content_text: transcript })
      .eq('id', messageRowId)
    if (error) {
      // Without the stored transcript the AI's context won't contain the
      // voice note, so a reply would answer the wrong message. Bail.
      console.error('[ai voice-note] storing transcript failed:', error.message)
      return null
    }
    return transcript
  } catch (err) {
    console.warn(
      '[ai voice-note] transcription failed (no AI reply for this voice note):',
      err instanceof Error ? err.message : err,
    )
    return null
  }
}

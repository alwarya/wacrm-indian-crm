import { supabaseAdmin } from './admin-client'
import { loadAiConfig } from './config'
import { MAX_TRANSCRIPTION_BYTES, transcribeAudio, transcriptionTarget } from './transcribe'
import { gistVoiceNote } from './media-gist'
import { downloadMedia, getMediaUrl } from '@/lib/whatsapp/meta-api'

/**
 * Transcribe an inbound WhatsApp voice note and store the transcript as
 * the message's `content_text`. That does two jobs: staff read it in the
 * inbox under the voice note (no more listening to every clip), and it
 * puts the voice note in the AI's conversation context.
 *
 * Runs whenever the account's AI is switched on with a provider that has
 * speech-to-text (Groq or OpenAI), whether or not the bot auto-replies:
 * the transcript is for staff first. Never throws: any failure returns
 * null and the voice note simply stays audio-only, as before.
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
    if (!config || !transcriptionTarget(config)) {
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

/**
 * For a long voice note, store a one-line gist next to its transcript
 * (`messages.ai_media_description`) so staff can scan it on a phone.
 * Called after the AI reply has gone out, so it never slows the bot.
 * Never throws.
 */
export async function storeVoiceNoteGist(args: {
  accountId: string
  messageRowId: string
  transcript: string
}): Promise<string | null> {
  const { accountId, messageRowId, transcript } = args
  try {
    const db = supabaseAdmin()
    const config = await loadAiConfig(db, accountId)
    if (!config) return null
    const gist = await gistVoiceNote({ config, transcript })
    if (!gist) return null
    const { error } = await db
      .from('messages')
      .update({ ai_media_description: gist })
      .eq('id', messageRowId)
    if (error) {
      console.warn('[ai voice-note] storing gist failed:', error.message)
      return null
    }
    return gist
  } catch (err) {
    console.warn(
      '[ai voice-note] gist skipped:',
      err instanceof Error ? err.message : err,
    )
    return null
  }
}

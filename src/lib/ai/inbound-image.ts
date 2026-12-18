import { supabaseAdmin } from './admin-client'
import { loadAiConfig } from './config'
import { MAX_VISION_IMAGE_BYTES, describeImage, visionTarget } from './vision'
import { downloadMedia, getMediaUrl } from '@/lib/whatsapp/meta-api'

/**
 * Describe an inbound WhatsApp image with a vision model and store the
 * description on the message (`messages.ai_media_description`,
 * migration 071). Staff see it under the photo in the inbox ("What's in
 * the photo"), and it puts the image in the AI's conversation context.
 * The customer's caption stays in `content_text`, untouched.
 *
 * Returns the stored description, or null. Runs whenever the account's
 * AI is switched on with a provider that has a known vision model,
 * whether or not the bot auto-replies. Never throws: on any failure the
 * image reaches the AI as "couldn't be viewed", so the bot hands off
 * instead of guessing.
 */
export async function describeInboundImage(args: {
  accountId: string
  /** Our `messages.id` for the stored inbound row. */
  messageRowId: string
  /** Meta's media id for the image. */
  mediaId: string
  /** The account's decrypted WhatsApp access token. */
  accessToken: string
}): Promise<string | null> {
  const { accountId, messageRowId, mediaId, accessToken } = args
  try {
    const db = supabaseAdmin()
    const config = await loadAiConfig(db, accountId)
    if (!config || !visionTarget(config)) return null

    const info = await getMediaUrl({ mediaId, accessToken })
    if (info.fileSize !== null && info.fileSize > MAX_VISION_IMAGE_BYTES) return null
    const { buffer } = await downloadMedia({ downloadUrl: info.url, accessToken })

    const description = await describeImage({
      config,
      image: buffer,
      mimeType: info.mimeType,
    })
    if (!description) return null

    const { error } = await db
      .from('messages')
      .update({ ai_media_description: description })
      .eq('id', messageRowId)
    if (error) {
      console.error(
        '[ai image] storing description failed (migration 071 applied?):',
        error.message,
      )
      return null
    }
    return description
  } catch (err) {
    console.warn(
      '[ai image] description failed (image goes to the AI as not viewable):',
      err instanceof Error ? err.message : err,
    )
    return null
  }
}

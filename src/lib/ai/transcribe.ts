import type { AiConfig } from './types'
import { normalizeOpenAiCompatibleBaseUrl } from './providers/openai-compatible'
import { isDeliverableUrl } from '@/lib/webhooks/ssrf'

// ============================================================
// Voice-note transcription (speech-to-text) for the AI auto-reply.
//
// Uses the account's own BYO key against an OpenAI-style
// `/audio/transcriptions` endpoint: Groq's Whisper when the account is
// on Groq, OpenAI's Whisper when it is on OpenAI. Anthropic has no
// speech-to-text endpoint, so Anthropic accounts don't transcribe.
// ============================================================

const OPENAI_TRANSCRIPTIONS_URL = 'https://api.openai.com/v1/audio/transcriptions'
const GROQ_TRANSCRIPTION_MODEL = 'whisper-large-v3-turbo'
const OPENAI_TRANSCRIPTION_MODEL = 'whisper-1'

/** Whisper endpoints (Groq free tier, OpenAI) cap uploads at 25 MB. */
export const MAX_TRANSCRIPTION_BYTES = 24 * 1024 * 1024

const DEFAULT_TRANSCRIPTION_TIMEOUT_MS = 15_000

/** Per-call transcription timeout. Override with `AI_TRANSCRIPTION_TIMEOUT_MS`.
 *  Kept well under the webhook's 60 s budget, which the reply's own LLM
 *  call also has to fit in. */
export function transcriptionTimeoutMs(): number {
  const raw = Number(process.env.AI_TRANSCRIPTION_TIMEOUT_MS)
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_TRANSCRIPTION_TIMEOUT_MS
}

export interface TranscriptionTarget {
  endpoint: string
  model: string
}

/**
 * Where (and with which model) to transcribe for this account, or null
 * when its provider has no speech-to-text. `AI_TRANSCRIPTION_MODEL`
 * overrides the model for any OpenAI-style provider.
 */
export function transcriptionTarget(
  config: Pick<AiConfig, 'provider' | 'baseUrl'>,
): TranscriptionTarget | null {
  const override = process.env.AI_TRANSCRIPTION_MODEL?.trim() || null

  if (config.provider === 'openai') {
    return {
      endpoint: OPENAI_TRANSCRIPTIONS_URL,
      model: override ?? OPENAI_TRANSCRIPTION_MODEL,
    }
  }

  if (config.provider === 'openai_compatible' && config.baseUrl) {
    let chatEndpoint: string
    try {
      chatEndpoint = normalizeOpenAiCompatibleBaseUrl(config.baseUrl)
    } catch {
      return null
    }
    const endpoint = chatEndpoint.replace(/\/chat\/completions$/, '/audio/transcriptions')
    const isGroq = new URL(endpoint).hostname.toLowerCase() === 'api.groq.com'
    const model = override ?? (isGroq ? GROQ_TRANSCRIPTION_MODEL : null)
    // An unknown OpenAI-compatible host needs the model named explicitly:
    // there is no safe default to guess.
    return model ? { endpoint, model } : null
  }

  return null
}

/**
 * File name (with the extension Whisper sniffs the format from) for a
 * WhatsApp audio MIME type, or null for a format Whisper can't read
 * (e.g. AMR). WhatsApp voice notes are `audio/ogg; codecs=opus`.
 */
export function audioFileName(mimeType: string): string | null {
  const base = mimeType.split(';')[0].trim().toLowerCase()
  switch (base) {
    case 'audio/ogg':
    case 'audio/opus':
      return 'voice.ogg'
    case 'audio/mpeg':
    case 'audio/mp3':
      return 'voice.mp3'
    case 'audio/mp4':
    case 'audio/m4a':
    case 'audio/x-m4a':
      return 'voice.m4a'
    case 'audio/wav':
    case 'audio/x-wav':
      return 'voice.wav'
    case 'audio/webm':
      return 'voice.webm'
    case 'audio/flac':
      return 'voice.flac'
    default:
      return null
  }
}

/**
 * Transcribe one audio clip. Returns the trimmed transcript, or null when
 * the provider/format isn't supported or the clip has no speech. Throws
 * on a network or provider failure (the caller decides how to degrade).
 */
export async function transcribeAudio(args: {
  config: Pick<AiConfig, 'provider' | 'baseUrl' | 'apiKey'>
  audio: Buffer
  mimeType: string
  timeoutMs?: number
}): Promise<string | null> {
  const { config, audio, mimeType } = args
  const target = transcriptionTarget(config)
  const fileName = audioFileName(mimeType)
  if (!target || !fileName) return null
  if (audio.length === 0 || audio.length > MAX_TRANSCRIPTION_BYTES) return null

  // Same SSRF guard the chat call applies to a custom base URL.
  if (config.provider === 'openai_compatible' && !(await isDeliverableUrl(target.endpoint))) {
    throw new Error('Transcription endpoint is not a public URL')
  }

  const form = new FormData()
  form.append(
    'file',
    new Blob([new Uint8Array(audio)], { type: mimeType.split(';')[0].trim() }),
    fileName,
  )
  form.append('model', target.model)
  form.append('response_format', 'json')

  const res = await fetch(target.endpoint, {
    method: 'POST',
    redirect: 'manual',
    headers: { Authorization: `Bearer ${config.apiKey}` },
    body: form,
    signal: AbortSignal.timeout(args.timeoutMs ?? transcriptionTimeoutMs()),
  })
  if (!res.ok) {
    let detail = ''
    try {
      const body = (await res.json()) as { error?: { message?: string } | string }
      detail = typeof body?.error === 'string' ? body.error : (body?.error?.message ?? '')
    } catch {
      // Non-JSON error body.
    }
    throw new Error(
      `Transcription failed: HTTP ${res.status}${detail ? ` — ${detail}` : ''}`,
    )
  }
  const data = (await res.json().catch(() => null)) as { text?: unknown } | null
  const text = typeof data?.text === 'string' ? data.text.trim() : ''
  return text || null
}

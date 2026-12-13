import {
  AiError,
  type AiConfig,
  type AiUsage,
  type ChatMessage,
  type GenerateResult,
  type ProformaRequest,
} from './types'
import { HANDOFF_SENTINEL, PROFORMA_SENTINEL, aiRequestTimeoutMs } from './defaults'
import { generateOpenAi } from './providers/openai'
import { generateOpenAiCompatible } from './providers/openai-compatible'
import { generateAnthropic } from './providers/anthropic'

export interface GenerateArgs {
  config: AiConfig
  /** Fully-built system prompt (see `buildSystemPrompt`). */
  systemPrompt: string
  /** Recent conversation turns, oldest first. */
  messages: ChatMessage[]
  /** Repeated after the conversation (see `buildTurnReminder`). */
  reminder?: string | null
}

/**
 * Generate the next reply from the account's configured provider.
 * Dispatches to the right adapter, then parses the handoff sentinel out
 * of the raw text. Throws `AiError` on any provider/network failure.
 */
export async function generateReply(args: GenerateArgs): Promise<GenerateResult> {
  const { config, systemPrompt, messages, reminder } = args
  const timeoutMs = aiRequestTimeoutMs()
  const providerArgs = {
    apiKey: config.apiKey,
    model: config.model,
    systemPrompt,
    messages,
    timeoutMs,
    baseUrl: config.baseUrl,
    reminder: reminder ?? null,
  }

  let result: { text: string; usage: AiUsage | null }
  switch (config.provider) {
    case 'openai':
      result = await generateOpenAi(providerArgs)
      break
    case 'openai_compatible':
      result = await generateOpenAiCompatible(providerArgs)
      break
    case 'anthropic':
      result = await generateAnthropic(providerArgs)
      break
    default:
      throw new AiError(`Unsupported AI provider: ${config.provider}`, {
        code: 'unsupported_provider',
        status: 400,
      })
  }

  return parseGeneration(result.text, result.usage)
}

/**
 * Split the raw model output into `{ text, handoff, usage }`. The
 * sentinel can appear alone or trailing a partial reply; either way we
 * treat the turn as a handoff and strip the marker from any remaining
 * text. `usage` is passed straight through (null when the provider
 * didn't report it).
 */
export function parseGeneration(
  raw: string,
  usage: AiUsage | null = null,
): GenerateResult {
  if (raw.includes(PROFORMA_SENTINEL)) {
    const proforma = parseProformaRequest(raw.slice(raw.indexOf(PROFORMA_SENTINEL) + PROFORMA_SENTINEL.length))
    // A garbled request can't be priced safely: hand it to a human.
    return proforma
      ? { text: '', handoff: false, usage, proforma }
      : { text: '', handoff: true, usage, proforma: null, proformaInvalid: true }
  }
  const handoff = raw.includes(HANDOFF_SENTINEL)
  const text = raw.split(HANDOFF_SENTINEL).join('').trim()
  return { text, handoff, usage }
}

/** Most distinct lines and the largest quantity an automatic proforma takes. */
export const PROFORMA_MAX_ITEMS = 20
export const PROFORMA_MAX_QUANTITY = 100_000

/**
 * Parse the JSON after the proforma sentinel. Tolerates code fences and
 * surrounding prose; returns null unless every item is a catalogue code
 * with a whole quantity in range. Repeated codes are summed.
 */
export function parseProformaRequest(after: string): ProformaRequest | null {
  const start = after.indexOf('{')
  const end = after.lastIndexOf('}')
  if (start === -1 || end <= start) return null
  let data: unknown
  try {
    data = JSON.parse(after.slice(start, end + 1))
  } catch {
    return null
  }
  const items = (data as { items?: unknown } | null)?.items
  if (!Array.isArray(items) || items.length === 0 || items.length > PROFORMA_MAX_ITEMS) return null
  const merged = new Map<string, number>()
  for (const item of items) {
    const ref = (item as { product?: unknown })?.product
    const quantity = (item as { quantity?: unknown })?.quantity
    if (typeof ref !== 'string' || !/^\[?p\d{1,4}\]?$/i.test(ref.trim())) return null
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > PROFORMA_MAX_QUANTITY) {
      return null
    }
    const key = ref.trim().replace(/[[\]]/g, '').toUpperCase()
    merged.set(key, (merged.get(key) ?? 0) + quantity)
  }
  if ([...merged.values()].some((q) => q > PROFORMA_MAX_QUANTITY)) return null
  return { items: [...merged].map(([ref, quantity]) => ({ ref, quantity })) }
}

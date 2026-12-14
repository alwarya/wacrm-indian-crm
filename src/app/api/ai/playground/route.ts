import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'
import { loadAiConfig } from '@/lib/ai/config'
import { retrieveKnowledge } from '@/lib/ai/knowledge'
import { loadBusinessGrounding } from '@/lib/ai/catalogue'
import { generateReply } from '@/lib/ai/generate'
import { resolveProformaItems } from '@/lib/ai/proforma'
import { computeInvoice, formatRupees } from '@/lib/invoices/gst'
import { buildSystemPrompt, buildTurnReminder } from '@/lib/ai/defaults'
import { latestUserMessage } from '@/lib/ai/query'
import { AiError, type ChatMessage } from '@/lib/ai/types'
import { getRequestT } from '@/lib/i18n/translate-request'

const t = getRequestT('Api')

// Keep the tested transcript bounded, mirroring the live context window.
const MAX_TURNS = 20

/**
 * POST /api/ai/playground  (agent+)
 *
 * Test-chat with the account's agent WITHOUT touching WhatsApp. Runs the
 * exact same path the auto-reply bot uses — knowledge-base retrieval +
 * `auto_reply` system prompt + the configured provider — so what you see
 * here is what a real customer would get. Reads the config even when the
 * master switch is off (requireActive:false) so you can try it before
 * going live. Stateless: the client sends the running transcript each turn.
 */
export async function POST(request: Request) {
  try {
    const { supabase, accountId, userId } = await requireRole('agent')

    const limit = await checkRateLimit(`ai-playground:${userId}`, RATE_LIMITS.aiDraft)
    if (!limit.success) return rateLimitResponse(limit)

    const body = await request.json().catch(() => null)
    const rawMessages = Array.isArray(body?.messages) ? body.messages : null
    if (!rawMessages) {
      return NextResponse.json({ error: t('ai.messagesRequired') }, { status: 400 })
    }

    const messages: ChatMessage[] = rawMessages
      .filter(
        (m: unknown): m is ChatMessage =>
          !!m &&
          typeof m === 'object' &&
          ((m as ChatMessage).role === 'user' ||
            (m as ChatMessage).role === 'assistant') &&
          typeof (m as ChatMessage).content === 'string' &&
          (m as ChatMessage).content.trim().length > 0,
      )
      .slice(-MAX_TURNS)

    if (messages.length === 0) {
      return NextResponse.json(
        { error: t('ai.sendMessageToTest') },
        { status: 400 },
      )
    }

    const config = await loadAiConfig(supabase, accountId, {
      requireActive: false,
    }).catch((err) => {
      console.error('[ai/playground] loadAiConfig error:', err)
      throw new AiError(t('ai.storedKeyUndecryptable'), {
        code: 'key_decrypt_failed',
        status: 400,
      })
    })
    if (!config) {
      return NextResponse.json(
        {
          error: t('ai.noAgentConfigured'),
          code: 'ai_not_configured',
        },
        { status: 400 },
      )
    }

    const [knowledge, grounding] = await Promise.all([
      retrieveKnowledge(supabase, accountId, config, latestUserMessage(messages)),
      loadBusinessGrounding(supabase, accountId),
    ])
    const systemPrompt = buildSystemPrompt({
      userPrompt: config.systemPrompt,
      mode: 'auto_reply',
      knowledge,
      catalogue: grounding.catalogueText,
      businessName: grounding.businessName,
      proforma: grounding.catalogue.products.length > 0,
    })
    const reminder = buildTurnReminder({
      businessName: grounding.businessName,
      hasCatalogue: grounding.catalogueText.length > 0,
      proforma: grounding.catalogue.products.length > 0,
    })

    const generated = await generateReply({ config, systemPrompt, messages, reminder })
    // The playground never sends anything: show what the live bot would
    // send for a proforma request instead of the raw sentinel.
    if (generated.proforma) {
      const items = resolveProformaItems(grounding.catalogue, generated.proforma)
      if (items) {
        const totals = computeInvoice(items, { chargesGst: false, intraState: true })
        const lines = items.map((i) => `• ${i.quantity} × ${i.description}`).join('\n')
        return NextResponse.json({
          reply: `📄 Would send a proforma (quotation) PDF:\n${lines}\nBefore GST: ${formatRupees(totals.taxablePaise)}`,
          handoff: false,
          proforma: items.map((i) => ({ description: i.description, quantity: i.quantity })),
        })
      }
    }
    // A proforma that names an unknown product goes to a human, as in the live bot.
    const handoff = generated.handoff || !!generated.proforma
    return NextResponse.json({ reply: generated.text, handoff })
  } catch (err) {
    if (err instanceof AiError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.status },
      )
    }
    return toErrorResponse(err)
  }
}

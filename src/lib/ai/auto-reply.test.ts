import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { AiConfig } from './types'

// Shared, hoisted mock state so the module mocks can close over it.
const h = vi.hoisted(() => ({
  loadAiConfig: vi.fn(),
  buildConversationContext: vi.fn(),
  retrieveKnowledge: vi.fn(),
  generateReply: vi.fn(),
  engineSendText: vi.fn(),
  loadAccountMetaCredentials: vi.fn(),
  sendTypingIndicator: vi.fn(),
  loadBusinessGrounding: vi.fn(),
  sendAutoProforma: vi.fn(),
  creditStatus: vi.fn(),
  state: {
    conv: null as Record<string, unknown> | null,
    autoResponders: [] as { id: string }[],
    claim: true as boolean,
    updatePayload: null as Record<string, unknown> | null,
    updates: [] as { payload: Record<string, unknown>; isNull: string[] }[],
    rpcCalls: [] as { name: string; args: unknown }[],
    latestInbound: [] as { message_id: string }[],
    holdingWon: true as boolean,
    chatStatuses: [] as Record<string, unknown>[],
    handoffMessage: null as string | null,
    contactLanguage: null as string | null,
  },
}))

vi.mock('./config', () => ({ loadAiConfig: h.loadAiConfig }))
vi.mock('@/lib/billing/credits', () => ({ creditStatus: h.creditStatus }))
vi.mock('./context', () => ({ buildConversationContext: h.buildConversationContext }))
vi.mock('./knowledge', () => ({ retrieveKnowledge: h.retrieveKnowledge }))
vi.mock('./generate', () => ({ generateReply: h.generateReply }))
vi.mock('./catalogue', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./catalogue')>()),
  loadBusinessGrounding: h.loadBusinessGrounding,
}))
vi.mock('./proforma', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./proforma')>()),
  sendAutoProforma: h.sendAutoProforma,
}))
vi.mock('@/lib/flows/meta-send', () => ({
  engineSendText: h.engineSendText,
  loadAccountMetaCredentials: h.loadAccountMetaCredentials,
}))
vi.mock('@/lib/whatsapp/meta-api', () => ({
  sendTypingIndicator: h.sendTypingIndicator,
}))
vi.mock('./admin-client', () => ({
  supabaseAdmin: () => ({
    from: (table: string) => {
      if (table === 'automations') {
        // .select().eq().eq().in().limit() → active auto-responders
        const chain = {
          select: () => chain,
          eq: () => chain,
          in: () => chain,
          limit: () =>
            Promise.resolve({ data: h.state.autoResponders, error: null }),
        }
        return chain
      }
      if (table === 'messages') {
        const chain = {
          select: () => chain,
          eq: () => chain,
          order: () => chain,
          limit: () =>
            Promise.resolve({ data: h.state.latestInbound, error: null }),
        }
        return chain
      }
      if (table === 'ai_configs') {
        return {
          update: () => ({ eq: () => Promise.resolve({ error: null }) }),
          select: () => ({
            eq: () => ({
              maybeSingle: () =>
                Promise.resolve({ data: { handoff_message: h.state.handoffMessage }, error: null }),
            }),
          }),
        }
      }
      if (table === 'contacts') {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: () =>
                Promise.resolve({ data: { language: h.state.contactLanguage }, error: null }),
            }),
          }),
        }
      }
      // conversations
      return {
        select: () => ({
          eq: () => ({
            maybeSingle: () =>
              Promise.resolve({ data: h.state.conv, error: null }),
          }),
        }),
        update: (payload: Record<string, unknown>) => {
          if ('last_autoreply_status' in payload) {
            h.state.chatStatuses.push(payload)
            return { eq: () => Promise.resolve({ error: null }) }
          }
          if ('ai_handoff_notified_at' in payload) {
            h.state.updates.push({ payload, isNull: [] })
            return {
              eq: () => ({
                or: () => ({
                  select: () =>
                    Promise.resolve({ data: h.state.holdingWon ? [{ id: 'conv-1' }] : [], error: null }),
                }),
              }),
            }
          }
          h.state.updatePayload = { ...h.state.updatePayload, ...payload }
          const record = { payload, isNull: [] as string[] }
          h.state.updates.push(record)
          const result = Promise.resolve({ error: null })
          const filter = Object.assign(result, {
            is: (column: string) => {
              record.isNull.push(column)
              return result
            },
          })
          return { eq: () => filter }
        },
      }
    },
    rpc: (name: string, args: unknown) => {
      h.state.rpcCalls.push({ name, args })
      return Promise.resolve({ data: h.state.claim, error: null })
    },
  }),
}))

import { dispatchInboundToAiReply } from './auto-reply'

const ARGS = {
  accountId: 'acct-1',
  conversationId: 'conv-1',
  contactId: 'contact-1',
  configOwnerUserId: 'user-1',
  inboundMessageId: 'wamid.inbound-1',
}

function aiConfig(overrides: Partial<AiConfig> = {}): AiConfig {
  return {
    provider: 'openai',
    model: 'gpt-test',
    baseUrl: null,
    apiKey: 'sk-test',
    systemPrompt: null,
    isActive: true,
    autoReplyEnabled: true,
    autoReplyMaxPerConversation: 3,
    handoffAgentId: null,
    embeddingsApiKey: null,
    ...overrides,
  }
}

beforeEach(() => {
  h.state.conv = {
    assigned_agent_id: null,
    ai_autoreply_disabled: false,
    ai_reply_count: 0,
  }
  h.state.autoResponders = []
  h.state.claim = true
  h.state.updatePayload = null
  h.state.updates = []
  h.state.rpcCalls = []
  h.state.latestInbound = [{ message_id: 'wamid.inbound-1' }]
  h.state.holdingWon = true
  h.state.chatStatuses = []
  h.state.handoffMessage = null
  h.state.contactLanguage = null
  h.loadAiConfig.mockResolvedValue(aiConfig())
  h.creditStatus.mockResolvedValue({ plan: 'pro', balance: 100, outOfCredits: false, paid: false, planKnown: true })
  h.buildConversationContext.mockResolvedValue([{ role: 'user', content: 'hi' }])
  h.retrieveKnowledge.mockResolvedValue([])
  h.generateReply.mockResolvedValue({ text: 'Hello!', handoff: false })
  h.engineSendText.mockResolvedValue({ whatsapp_message_id: 'm1' })
  h.loadAccountMetaCredentials.mockResolvedValue({
    phoneNumberId: 'pn-1',
    accessToken: 'tok',
  })
  h.sendTypingIndicator.mockResolvedValue(undefined)
  h.loadBusinessGrounding.mockResolvedValue({
    businessName: null,
    catalogue: { products: [], truncated: false },
    catalogueText: '',
  })
  h.sendAutoProforma.mockResolvedValue({
    invoiceId: 'inv-1',
    invoiceNumber: 'PI/26-27/0001',
    pdfUrl: 'https://x/p.pdf',
    grandTotalPaise: 29500000,
    sent: true,
  })
})

describe('dispatchInboundToAiReply — eligibility gates', () => {
  it('claims a slot and sends on the happy path', async () => {
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.rpcCalls).toEqual([
      {
        name: 'claim_ai_reply_slot',
        args: { conversation_id: 'conv-1', max_replies: 3 },
      },
    ])
    expect(h.engineSendText).toHaveBeenCalledWith(
      expect.objectContaining({ conversationId: 'conv-1', text: 'Hello!' }),
    )
  })

  it('grounds the reply in retrieved knowledge', async () => {
    h.retrieveKnowledge.mockResolvedValue(['Returns accepted within 30 days.'])
    await dispatchInboundToAiReply(ARGS)
    expect(h.retrieveKnowledge).toHaveBeenCalled()
    const systemPrompt = h.generateReply.mock.calls[0][0].systemPrompt as string
    expect(systemPrompt).toContain('Returns accepted within 30 days.')
  })

  it('pauses at a zero credit balance', async () => {
    h.creditStatus.mockResolvedValue({ plan: 'starter', balance: 0, outOfCredits: true, paid: false, planKnown: true })
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).not.toHaveBeenCalled()
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(h.state.chatStatuses.at(-1)).toMatchObject({ last_autoreply_status: 'out_of_credits' })
  })

  it('stands down when an active message-level automation exists', async () => {
    h.state.autoResponders = [{ id: 'auto-1' }]
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).not.toHaveBeenCalled()
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
  })

  it('does not send when the atomic slot claim loses the race', async () => {
    h.state.claim = false
    await dispatchInboundToAiReply(ARGS)
    // It still attempts the claim, but the send is skipped.
    expect(h.state.rpcCalls).toHaveLength(1)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('skips when the slot claim is refused after a human takeover', async () => {
    h.state.claim = false
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).toHaveBeenCalledTimes(1)
    expect(h.state.rpcCalls).toHaveLength(1)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('leaves the reply to the newer run when another inbound arrived', async () => {
    h.state.latestInbound = [{ message_id: 'wamid.inbound-2' }]
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.rpcCalls).toHaveLength(0)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('replies when the triggering inbound is still the latest', async () => {
    h.state.latestInbound = [{ message_id: 'wamid.inbound-1' }]
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).toHaveBeenCalledTimes(1)
  })

  it('skips when AI is off / not configured', async () => {
    h.loadAiConfig.mockResolvedValue(null)
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).not.toHaveBeenCalled()
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('skips when auto-reply is disabled for the account', async () => {
    h.loadAiConfig.mockResolvedValue(aiConfig({ autoReplyEnabled: false }))
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('skips when a human agent is assigned', async () => {
    h.state.conv = {
      assigned_agent_id: 'agent-9',
      ai_autoreply_disabled: false,
      ai_reply_count: 0,
    }
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
  })

  it('skips when auto-reply was disabled on this conversation', async () => {
    h.state.conv = {
      assigned_agent_id: null,
      ai_autoreply_disabled: true,
      ai_reply_count: 0,
    }
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('skips when the per-conversation cap is reached', async () => {
    h.state.conv = {
      assigned_agent_id: null,
      ai_autoreply_disabled: false,
      ai_reply_count: 3,
    }
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('skips when there is nothing to reply to', async () => {
    h.buildConversationContext.mockResolvedValue([])
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).not.toHaveBeenCalled()
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
  })
})

describe('dispatchInboundToAiReply — typing indicator (#527)', () => {
  it('shows "typing…" on the inbound wamid before calling the LLM', async () => {
    await dispatchInboundToAiReply(ARGS)
    expect(h.loadAccountMetaCredentials).toHaveBeenCalledWith(
      expect.anything(),
      'acct-1',
    )
    expect(h.sendTypingIndicator).toHaveBeenCalledTimes(1)
    expect(h.sendTypingIndicator).toHaveBeenCalledWith({
      phoneNumberId: 'pn-1',
      accessToken: 'tok',
      messageId: 'wamid.inbound-1',
    })
    // Ordering: the indicator goes out while the customer waits on the
    // model, not after the reply is already generated.
    const typingOrder = h.sendTypingIndicator.mock.invocationCallOrder[0]
    const llmOrder = h.generateReply.mock.invocationCallOrder[0]
    expect(typingOrder).toBeLessThan(llmOrder)
    expect(h.engineSendText).toHaveBeenCalledTimes(1)
  })

  it('still sends the reply when the indicator request fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    h.sendTypingIndicator.mockRejectedValue(new Error('Meta API error: 400'))
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply).toHaveBeenCalledTimes(1)
    expect(h.engineSendText).toHaveBeenCalledWith(
      expect.objectContaining({ conversationId: 'conv-1', text: 'Hello!' }),
    )
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('typing indicator failed'),
      expect.any(Error),
    )
    warn.mockRestore()
  })

  it('still sends the reply when the WhatsApp credentials cannot be loaded', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    h.loadAccountMetaCredentials.mockRejectedValue(
      new Error('WhatsApp not configured for this account'),
    )
    await dispatchInboundToAiReply(ARGS)
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
    expect(h.engineSendText).toHaveBeenCalledTimes(1)
    warn.mockRestore()
  })

  it('skips the indicator when no inbound wamid is supplied', async () => {
    const { inboundMessageId: _omit, ...legacyArgs } = ARGS
    void _omit
    await dispatchInboundToAiReply(legacyArgs)
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
    expect(h.loadAccountMetaCredentials).not.toHaveBeenCalled()
    expect(h.engineSendText).toHaveBeenCalledTimes(1)
  })

  it('does not fire when a gate short-circuits before the LLM', async () => {
    h.loadAiConfig.mockResolvedValue(aiConfig({ autoReplyEnabled: false }))
    await dispatchInboundToAiReply(ARGS)
    expect(h.sendTypingIndicator).not.toHaveBeenCalled()
    expect(h.loadAccountMetaCredentials).not.toHaveBeenCalled()
  })
})

describe('dispatchInboundToAiReply — handoff', () => {
  const handoff = () => h.generateReply.mockResolvedValue({ text: '', handoff: true })

  it('keeps auto-reply on, writes a summary, and sends a holding reply', async () => {
    handoff()
    await dispatchInboundToAiReply(ARGS)
    // The bot is NOT paused for good.
    expect(h.state.updates.some((u) => 'ai_autoreply_disabled' in u.payload)).toBe(false)
    expect(h.state.updatePayload?.ai_handoff_summary).toContain('AI agent handed off')
    expect(h.state.updatePayload).not.toHaveProperty('assigned_agent_id')
    expect(h.engineSendText).toHaveBeenCalledWith(
      expect.objectContaining({
        text: 'Thanks for your message! Someone from our team will reply shortly.',
        aiGenerated: true,
      }),
    )
  })

  it('counts the holding reply as an AI reply', async () => {
    handoff()
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.rpcCalls.map((c) => c.name)).toEqual(['claim_ai_reply_slot'])
  })

  it('does not send a holding reply when one went out in the last 30 minutes', async () => {
    handoff()
    h.state.holdingWon = false
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(h.state.rpcCalls).toHaveLength(0)
  })

  it('does not send a holding reply once the reply cap is used up', async () => {
    handoff()
    h.state.claim = false
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).not.toHaveBeenCalled()
  })

  it('uses the account wording when set', async () => {
    handoff()
    h.state.handoffMessage = 'Hum jald reply karenge.'
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).toHaveBeenCalledWith(expect.objectContaining({ text: 'Hum jald reply karenge.' }))
  })

  it("answers in the contact's language by default", async () => {
    handoff()
    h.state.contactLanguage = 'Hinglish'
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).toHaveBeenCalledWith(
      expect.objectContaining({ text: expect.stringContaining('shukriya') }),
    )
  })

  it('routes to the configured handoff agent on handoff', async () => {
    h.loadAiConfig.mockResolvedValue(aiConfig({ handoffAgentId: 'agent-7' }))
    handoff()
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.updatePayload).toMatchObject({ assigned_agent_id: 'agent-7' })
  })

  it('assigns the handoff agent only while the thread is still unassigned', async () => {
    h.loadAiConfig.mockResolvedValue(aiConfig({ handoffAgentId: 'agent-7' }))
    handoff()
    await dispatchInboundToAiReply(ARGS)
    const assign = h.state.updates.find((u) => 'assigned_agent_id' in u.payload)
    expect(assign?.payload).toEqual({ assigned_agent_id: 'agent-7' })
    expect(assign?.isNull).toEqual(['assigned_agent_id'])
  })

  it('tries the AI again on the next message (no sticky pause)', async () => {
    handoff()
    await dispatchInboundToAiReply(ARGS)
    h.generateReply.mockResolvedValue({ text: 'Hello!', handoff: false })
    h.engineSendText.mockClear()
    await dispatchInboundToAiReply(ARGS)
    expect(h.engineSendText).toHaveBeenCalledWith(expect.objectContaining({ text: 'Hello!' }))
  })
})

describe('dispatchInboundToAiReply — per-chat outcome', () => {
  it('records the outcome on the conversation as well', async () => {
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.chatStatuses.at(-1)).toMatchObject({ last_autoreply_status: 'sent', last_autoreply_error: null })
  })
  it('records why a chat was skipped', async () => {
    h.state.conv = { assigned_agent_id: 'agent-1', ai_autoreply_disabled: false, ai_reply_count: 0 }
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.chatStatuses.at(-1)).toMatchObject({ last_autoreply_status: 'agent_assigned' })
  })
  it('records holding_sent on handoff', async () => {
    h.generateReply.mockResolvedValue({ text: '', handoff: true })
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.chatStatuses.at(-1)).toMatchObject({ last_autoreply_status: 'holding_sent' })
  })
})

describe('dispatchInboundToAiReply — automatic proforma', () => {
  const WATCH = {
    id: 'prod-1',
    name: 'Titan analog watch (Black Strip)',
    sku: 'TTN-500',
    hsn_sac: '9102',
    unit: 'pcs',
    unit_price: '5000.00',
    gst_rate: '18.00',
    price_includes_gst: false,
  }
  const withCatalogue = () =>
    h.loadBusinessGrounding.mockResolvedValue({
      businessName: 'Nagpur Watches',
      catalogue: { products: [WATCH], truncated: false },
      catalogueText: '- [P1] Titan analog watch (Black Strip) (SKU TTN-500): ₹5,000.00 per pcs + 18% GST',
    })
  const lastStatus = () => h.state.chatStatuses.at(-1)?.last_autoreply_status

  it('offers proformas in the prompt only when there is a catalogue', async () => {
    await dispatchInboundToAiReply(ARGS)
    expect(h.generateReply.mock.calls[0][0].systemPrompt).not.toContain('[[PROFORMA]]')
    h.generateReply.mockClear()
    withCatalogue()
    await dispatchInboundToAiReply(ARGS)
    const call = h.generateReply.mock.calls[0][0]
    expect(call.systemPrompt).toContain('[[PROFORMA]]')
    expect(call.systemPrompt).toContain('[P1] Titan analog watch (Black Strip)')
    expect(call.reminder).toContain('[[PROFORMA]]')
  })

  it('prices the request from the catalogue and sends the proforma', async () => {
    withCatalogue()
    h.generateReply.mockResolvedValue({
      text: '',
      handoff: false,
      usage: null,
      proforma: { items: [{ ref: 'P1', quantity: 50 }] },
    })
    await dispatchInboundToAiReply(ARGS)
    expect(h.state.rpcCalls.map((c) => c.name)).toEqual(['claim_ai_reply_slot'])
    expect(h.sendAutoProforma).toHaveBeenCalledWith(
      expect.objectContaining({
        accountId: 'acct-1',
        conversationId: 'conv-1',
        contactId: 'contact-1',
        configOwnerUserId: 'user-1',
        items: [
          expect.objectContaining({
            description: 'Titan analog watch (Black Strip)',
            sku: 'TTN-500',
            hsnSac: '9102',
            quantity: 50,
            unitPrice: 5000,
            gstRate: 18,
            priceIncludesGst: false,
          }),
        ],
      }),
    )
    expect(h.engineSendText).not.toHaveBeenCalled()
    expect(lastStatus()).toBe('proforma_sent')
  })

  it('hands off when the request names a product not in the catalogue', async () => {
    withCatalogue()
    h.generateReply.mockResolvedValue({
      text: '',
      handoff: false,
      usage: null,
      proforma: { items: [{ ref: 'P7', quantity: 1 }] },
    })
    await dispatchInboundToAiReply(ARGS)
    expect(h.sendAutoProforma).not.toHaveBeenCalled()
    expect(lastStatus()).toBe('holding_sent')
    expect(h.state.chatStatuses.at(-1)?.last_autoreply_error).toMatch(/not in the catalogue/)
  })

  it('hands off when the request could not be read', async () => {
    withCatalogue()
    h.generateReply.mockResolvedValue({
      text: '',
      handoff: true,
      usage: null,
      proforma: null,
      proformaInvalid: true,
    })
    await dispatchInboundToAiReply(ARGS)
    expect(h.sendAutoProforma).not.toHaveBeenCalled()
    expect(h.state.chatStatuses.at(-1)?.last_autoreply_error).toMatch(/unreadable/)
  })

  it('hands off with the reason when the proforma cannot be issued', async () => {
    withCatalogue()
    h.generateReply.mockResolvedValue({
      text: '',
      handoff: false,
      usage: null,
      proforma: { items: [{ ref: 'P1', quantity: 2 }] },
    })
    h.sendAutoProforma.mockRejectedValue(new Error('storage down'))
    await dispatchInboundToAiReply(ARGS)
    expect(lastStatus()).toBe('holding_sent')
    expect(h.state.chatStatuses.at(-1)?.last_autoreply_error).toMatch(/Automatic proforma failed: storage down/)
  })

  it('does not issue a proforma when a newer message arrived', async () => {
    withCatalogue()
    h.state.latestInbound = [{ message_id: 'wamid.newer' }]
    h.generateReply.mockResolvedValue({
      text: '',
      handoff: false,
      usage: null,
      proforma: { items: [{ ref: 'P1', quantity: 2 }] },
    })
    await dispatchInboundToAiReply(ARGS)
    expect(h.sendAutoProforma).not.toHaveBeenCalled()
    expect(lastStatus()).toBe('newer_inbound')
  })
})

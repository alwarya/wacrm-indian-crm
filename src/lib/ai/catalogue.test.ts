import { describe, expect, it } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { MAX_CATALOGUE_PRODUCTS, formatCatalogue, loadCatalogue } from './catalogue'
import { buildSystemPrompt } from './defaults'

const watch = {
  name: 'Titan analog watch (Black Strap)',
  sku: 'TTN-500',
  unit: 'pcs',
  unit_price: '5000.00',
  gst_rate: '18.00',
  price_includes_gst: false,
}

function fakeDb(result: { data: unknown; error: unknown }): SupabaseClient {
  const chain = {
    from: () => chain,
    select: () => chain,
    eq: () => chain,
    order: () => chain,
    limit: () => Promise.resolve(result),
  }
  return chain as unknown as SupabaseClient
}

describe('formatCatalogue', () => {
  it('lists each product with SKU, price, unit and GST treatment', () => {
    const text = formatCatalogue({
      products: [
        watch,
        { ...watch, name: 'Gift box', sku: null, unit_price: 150, gst_rate: 0 },
        { ...watch, name: 'Cake 1kg', sku: null, unit: 'kg', unit_price: 590, gst_rate: 5, price_includes_gst: true },
      ],
      truncated: false,
    })
    expect(text).toBe(
      [
        '- [P1] Titan analog watch (Black Strap) (SKU TTN-500): ₹5,000.00 per pcs + 18% GST',
        '- [P2] Gift box: ₹150.00 per pcs no GST',
        '- [P3] Cake 1kg: ₹590.00 per kg incl. 5% GST',
      ].join('\n'),
    )
  })

  it('says when the list was cut short', () => {
    expect(formatCatalogue({ products: [watch], truncated: true })).toContain('more products not listed')
  })
})

describe('loadCatalogue', () => {
  it('caps the list and flags truncation', async () => {
    const rows = Array.from({ length: MAX_CATALOGUE_PRODUCTS + 1 }, (_, i) => ({ ...watch, name: `P${i}` }))
    const c = await loadCatalogue(fakeDb({ data: rows, error: null }), 'acct')
    expect(c.products).toHaveLength(MAX_CATALOGUE_PRODUCTS)
    expect(c.truncated).toBe(true)
  })

  it('returns an empty list on error instead of throwing', async () => {
    const c = await loadCatalogue(fakeDb({ data: null, error: { message: 'relation "products" does not exist' } }), 'acct')
    expect(c).toEqual({ products: [], truncated: false })
  })
})

describe('buildSystemPrompt with a catalogue', () => {
  it('adds the product list and tells the model it outranks older chat messages', () => {
    const prompt = buildSystemPrompt({
      userPrompt: null,
      mode: 'auto_reply',
      catalogue: formatCatalogue({ products: [watch], truncated: false }),
    })
    expect(prompt).toContain('Product catalogue')
    expect(prompt).toContain('[P1] Titan analog watch (Black Strap) (SKU TTN-500): ₹5,000.00 per pcs + 18% GST')
    expect(prompt).toContain('this list is current and takes priority')
    expect(prompt).toContain('Do not offer, invent or describe products that are not in this list')
  })

  it('leaves the section out when there are no products', () => {
    const prompt = buildSystemPrompt({ userPrompt: null, mode: 'draft', catalogue: '' })
    expect(prompt).not.toContain('Product catalogue')
  })
})

describe('business grounding', () => {
  it('names the business and warns that earlier replies can be wrong', async () => {
    const { buildSystemPrompt: build } = await import('./defaults')
    const prompt = build({ userPrompt: null, mode: 'auto_reply', businessName: 'Alwarya Watches' })
    expect(prompt).toContain('a customer-messaging assistant for "Alwarya Watches"')
    expect(prompt).toContain('never make up another name or business type')
    expect(prompt).toContain('Earlier assistant replies in this conversation may contain mistakes')
  })

  it('still warns about earlier replies when the name is unknown', async () => {
    const { buildSystemPrompt: build } = await import('./defaults')
    const prompt = build({ userPrompt: null, mode: 'draft' })
    expect(prompt).toContain('for a business that uses a WhatsApp CRM')
    expect(prompt).toContain('Earlier assistant replies in this conversation may contain mistakes')
  })

  it('builds a reminder from the name and catalogue, or nothing', async () => {
    const { buildTurnReminder } = await import('./defaults')
    expect(buildTurnReminder({ businessName: 'Alwarya Watches', hasCatalogue: true })).toBe(
      'Reminder: You are replying for "Alwarya Watches"; use that name only. For anything about products or prices, use only the Product catalogue in the first system message; ignore other products or prices mentioned earlier in this chat. If an earlier reply in this chat contradicts this, do not repeat it.',
    )
    expect(buildTurnReminder({ businessName: '  ', hasCatalogue: false })).toBeNull()
  })
})

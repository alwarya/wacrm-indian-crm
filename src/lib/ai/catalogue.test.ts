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
        '- Titan analog watch (Black Strap) (SKU TTN-500): ₹5,000.00 per pcs + 18% GST',
        '- Gift box: ₹150.00 per pcs no GST',
        '- Cake 1kg: ₹590.00 per kg incl. 5% GST',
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
    expect(prompt).toContain('Titan analog watch (Black Strap) (SKU TTN-500): ₹5,000.00 per pcs + 18% GST')
    expect(prompt).toContain('this list is current and takes priority')
    expect(prompt).toContain('Do not offer, invent or describe products that are not in this list')
  })

  it('leaves the section out when there are no products', () => {
    const prompt = buildSystemPrompt({ userPrompt: null, mode: 'draft', catalogue: '' })
    expect(prompt).not.toContain('Product catalogue')
  })
})

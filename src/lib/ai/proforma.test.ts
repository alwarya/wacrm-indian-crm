import { describe, expect, it } from 'vitest'
import { parseGeneration, parseProformaRequest, PROFORMA_MAX_QUANTITY } from './generate'
import { resolveProformaItems } from './proforma'
import { formatCatalogue, resolveCatalogueRef } from './catalogue'
import { buildSystemPrompt } from './defaults'

const catalogue = {
  products: [
    { id: 'a', name: 'Black strap watch', sku: 'B1', hsn_sac: '9102', unit: 'pcs', unit_price: '5000.00', gst_rate: '18.00', price_includes_gst: false },
    { id: 'b', name: 'White strap watch', sku: null, hsn_sac: null, unit: 'pcs', unit_price: 4500, gst_rate: 12, price_includes_gst: true },
  ],
  truncated: false,
}

describe('parseGeneration with a proforma request', () => {
  it('reads the items after the sentinel', () => {
    const r = parseGeneration('[[PROFORMA]] {"items":[{"product":"P1","quantity":50}]}')
    expect(r).toMatchObject({ text: '', handoff: false, proforma: { items: [{ ref: 'P1', quantity: 50 }] } })
  })

  it('tolerates code fences and brackets, and sums repeated products', () => {
    const r = parseGeneration('[[PROFORMA]]\n```json\n{"items":[{"product":"[p1]","quantity":2},{"product":"P1","quantity":3},{"product":"P2","quantity":1}]}\n```')
    expect(r.proforma).toEqual({ items: [{ ref: 'P1', quantity: 5 }, { ref: 'P2', quantity: 1 }] })
  })

  it('treats an unreadable request as a handoff', () => {
    const r = parseGeneration('[[PROFORMA]] items: P1 x 50')
    expect(r).toMatchObject({ text: '', handoff: true, proforma: null, proformaInvalid: true })
  })

  it.each([
    ['{"items":[]}'],
    ['{"items":[{"product":"Titan","quantity":1}]}'],
    ['{"items":[{"product":"P1","quantity":1.5}]}'],
    ['{"items":[{"product":"P1","quantity":0}]}'],
    [`{"items":[{"product":"P1","quantity":${PROFORMA_MAX_QUANTITY + 1}}]}`],
  ])('rejects %s', (json) => {
    expect(parseProformaRequest(json)).toBeNull()
  })

  it('leaves ordinary replies alone', () => {
    expect(parseGeneration('Hello!')).toEqual({ text: 'Hello!', handoff: false, usage: null })
  })
})

describe('catalogue codes', () => {
  it('numbers products P1, P2… in the prompt list', () => {
    const text = formatCatalogue(catalogue)
    expect(text).toContain('- [P1] Black strap watch (SKU B1)')
    expect(text).toContain('- [P2] White strap watch')
  })

  it('resolves codes in any case, with or without brackets', () => {
    expect(resolveCatalogueRef(catalogue, 'p2')?.id).toBe('b')
    expect(resolveCatalogueRef(catalogue, '[P1]')?.id).toBe('a')
    expect(resolveCatalogueRef(catalogue, 'P3')).toBeNull()
    expect(resolveCatalogueRef(catalogue, 'Black strap watch')).toBeNull()
  })
})

describe('resolveProformaItems', () => {
  it('takes every price detail from the catalogue', () => {
    expect(resolveProformaItems(catalogue, { items: [{ ref: 'P1', quantity: 50 }, { ref: 'P2', quantity: 2 }] })).toEqual([
      { description: 'Black strap watch', sku: 'B1', hsnSac: '9102', unit: 'pcs', quantity: 50, unitPrice: 5000, gstRate: 18, priceIncludesGst: false },
      { description: 'White strap watch', sku: null, hsnSac: null, unit: 'pcs', quantity: 2, unitPrice: 4500, gstRate: 12, priceIncludesGst: true },
    ])
  })

  it('returns null when any code is unknown', () => {
    expect(resolveProformaItems(catalogue, { items: [{ ref: 'P1', quantity: 1 }, { ref: 'P9', quantity: 1 }] })).toBeNull()
  })
})

describe('prompt rules', () => {
  it('offers the proforma protocol only when enabled', () => {
    const on = buildSystemPrompt({ userPrompt: null, mode: 'auto_reply', proforma: true })
    expect(on).toContain('reply with exactly [[PROFORMA]] followed by JSON')
    expect(on).toContain('If the product or the quantity is unclear, ask one short question instead.')
    const off = buildSystemPrompt({ userPrompt: null, mode: 'auto_reply' })
    expect(off).not.toContain('[[PROFORMA]]')
    expect(off).toContain('so the team can send a proper invoice')
  })

  it('never offers proformas in inbox drafts', () => {
    expect(buildSystemPrompt({ userPrompt: null, mode: 'draft', proforma: true })).not.toContain('[[PROFORMA]]')
  })
})

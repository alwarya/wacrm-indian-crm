import { writeFileSync } from 'node:fs'
import { PDFDocument } from 'pdf-lib'
import { describe, expect, it } from 'vitest'
import { computeInvoice } from './gst'
import { renderInvoicePdf } from './pdf'
import type { InvoiceDocument } from './types'

function sample(overrides: Partial<InvoiceDocument> = {}, lineCount = 3): InvoiceDocument {
  const lines = Array.from({ length: lineCount }, (_, i) => ({
    description:
      i === 0
        ? 'Titan Women Analog Watch, black strap with white dial and date window'
        : `Item ${i + 1}`,
    sku: i === 0 ? 'TTN-2639-BLK' : null,
    hsnSac: '9102',
    quantity: i === 0 ? 6 : 1.5,
    unitPrice: i === 0 ? 2495 : 120.5,
    gstRate: 18,
  }))
  return {
    kind: 'tax_invoice',
    number: 'INV/26-27/0001',
    issueDate: '2026-12-13',
    seller: {
      name: 'Sharma Watch House',
      address: '12, MG Road, Pune 411001',
      phone: '+91 98765 43210',
      gstin: '27AAPFU0939F1ZV',
      stateCode: '27',
      stateName: 'Maharashtra',
      bankDetails: 'HDFC Bank, A/c 50100123456789, IFSC HDFC0001234',
      upiId: 'sharma@okhdfcbank',
      terms: 'Goods once sold will not be taken back. Subject to Pune jurisdiction.',
    },
    buyer: {
      name: 'Priya Mehta',
      address: 'Flat 4B, Lake View, Bengaluru 560001',
      phone: '+91 91234 56789',
      stateCode: '29',
      stateName: 'Karnataka',
    },
    placeOfSupply: { code: '29', name: 'Karnataka' },
    totals: computeInvoice(lines, { chargesGst: true, intraState: false }),
    notes: 'Delivery in 5–7 working days.',
    ...overrides,
  }
}

describe('renderInvoicePdf', () => {
  it('renders a one-page tax invoice', async () => {
    const bytes = await renderInvoicePdf(sample())
    expect(Buffer.from(bytes.slice(0, 5)).toString()).toBe('%PDF-')
    const doc = await PDFDocument.load(bytes)
    expect(doc.getPageCount()).toBe(1)
    expect(doc.getTitle()).toBe('Tax Invoice INV/26-27/0001')
    if (process.env.INVOICE_PDF_OUT) writeFileSync(process.env.INVOICE_PDF_OUT, bytes)
  })

  it('flows long item lists onto more pages', async () => {
    const bytes = await renderInvoicePdf(sample({}, 45))
    const doc = await PDFDocument.load(bytes)
    expect(doc.getPageCount()).toBeGreaterThan(1)
    if (process.env.INVOICE_PDF_OUT) writeFileSync(process.env.INVOICE_PDF_OUT.replace('.pdf', '-long.pdf'), bytes)
  })

  it('does not fail on text the font cannot draw (e.g. Devanagari)', async () => {
    const bytes = await renderInvoicePdf(
      sample({ buyer: { name: 'प्रिया मेहता', phone: '+91 91234 56789' } }),
    )
    expect(bytes.length).toBeGreaterThan(1000)
  })

  it('renders a proforma for a seller without GSTIN', async () => {
    const inv = sample({
      kind: 'proforma',
      number: 'PI/26-27/0003',
      seller: { name: 'Home Bakes', phone: '+91 90000 00000' },
      placeOfSupply: null,
    })
    inv.totals = computeInvoice(
      [{ description: 'Chocolate cake 1kg', quantity: 1, unitPrice: 900, gstRate: 0 }],
      { chargesGst: false, intraState: true },
    )
    const doc = await PDFDocument.load(await renderInvoicePdf(inv))
    expect(doc.getTitle()).toBe('Proforma Invoice PI/26-27/0003')
  })
})

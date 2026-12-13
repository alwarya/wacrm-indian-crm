import { describe, expect, it } from 'vitest'
import {
  InvoiceInputError,
  computeInvoice,
  financialYear,
  formatInvoiceNumber,
  formatRupees,
} from './gst'
import { amountInWords, integerToIndianWords } from './words'
import { gstinCheckChar, gstinStateCode, isValidGstin, normalizeGstin } from './states'

describe('computeInvoice', () => {
  it('splits GST into CGST + SGST within the same state', () => {
    const r = computeInvoice(
      [{ description: 'Kurta', quantity: 2, unitPrice: 999, gstRate: 5 }],
      { chargesGst: true, intraState: true },
    )
    expect(r.taxablePaise).toBe(199800)
    expect(r.cgstPaise + r.sgstPaise).toBe(9990)
    expect(r.cgstPaise).toBe(4995)
    expect(r.igstPaise).toBe(0)
    // 1998 + 99.90 = 2097.90 → rounded to 2098, round-off +0.10
    expect(r.roundOffPaise).toBe(10)
    expect(r.grandTotalPaise).toBe(209800)
  })

  it('charges IGST across states', () => {
    const r = computeInvoice(
      [{ description: 'Watch', quantity: 6, unitPrice: 2500, gstRate: 18 }],
      { chargesGst: true, intraState: false },
    )
    expect(r.igstPaise).toBe(270000)
    expect(r.cgstPaise + r.sgstPaise).toBe(0)
    expect(r.grandTotalPaise).toBe(1770000)
  })

  it('extracts GST from a GST-inclusive price', () => {
    const r = computeInvoice(
      [{ description: 'Cake', quantity: 1, unitPrice: 590, gstRate: 18, priceIncludesGst: true }],
      { chargesGst: true, intraState: true },
    )
    expect(r.taxablePaise).toBe(50000)
    expect(r.cgstPaise + r.sgstPaise).toBe(9000)
    expect(r.grandTotalPaise).toBe(59000)
  })

  it('gives the odd paisa to CGST so the halves add up', () => {
    const r = computeInvoice(
      [{ description: 'Item', quantity: 1, unitPrice: 10.1, gstRate: 5 }],
      { chargesGst: true, intraState: true },
    )
    // tax = round(1010 * 5%) = 51 paise → 26 + 25
    expect(r.lines[0].cgstPaise).toBe(26)
    expect(r.lines[0].sgstPaise).toBe(25)
  })

  it('applies a discount before tax', () => {
    const r = computeInvoice(
      [{ description: 'Saree', quantity: 1, unitPrice: 2000, gstRate: 5, discount: 200 }],
      { chargesGst: true, intraState: true },
    )
    expect(r.taxablePaise).toBe(180000)
    expect(r.grandTotalPaise).toBe(189000)
  })

  it('adds no tax when the seller has no GSTIN', () => {
    const r = computeInvoice(
      [{ description: 'Class fee', quantity: 1, unitPrice: 1500, gstRate: 18 }],
      { chargesGst: false, intraState: true },
    )
    expect(r.cgstPaise + r.sgstPaise + r.igstPaise).toBe(0)
    expect(r.lines[0].gstRate).toBe(0)
    expect(r.grandTotalPaise).toBe(150000)
  })

  it('keeps totals equal to the sum of the printed lines', () => {
    const r = computeInvoice(
      [
        { description: 'A', quantity: 3, unitPrice: 33.33, gstRate: 12 },
        { description: 'B', quantity: 1.5, unitPrice: 77.77, gstRate: 18 },
      ],
      { chargesGst: true, intraState: false },
    )
    const lineSum = r.lines.reduce((s, l) => s + l.totalPaise, 0)
    expect(lineSum + r.roundOffPaise).toBe(r.grandTotalPaise)
    expect(r.grandTotalPaise % 100).toBe(0)
  })

  it.each([
    [[], 'Add at least one item'],
    [[{ description: ' ', quantity: 1, unitPrice: 1, gstRate: 0 }], 'description is required'],
    [[{ description: 'x', quantity: 0, unitPrice: 1, gstRate: 0 }], 'quantity must be more than 0'],
    [[{ description: 'x', quantity: 1, unitPrice: -1, gstRate: 0 }], "price can't be negative"],
    [[{ description: 'x', quantity: 1, unitPrice: 1, gstRate: 41 }], 'between 0 and 40'],
    [[{ description: 'x', quantity: 1, unitPrice: 1, gstRate: 5, hsnSac: '12' }], 'HSN/SAC'],
    [[{ description: 'x', quantity: 1, unitPrice: 10, gstRate: 5, discount: 11 }], 'discount is more'],
  ])('rejects bad input %#', (lines, message) => {
    expect(() => computeInvoice(lines as never, { chargesGst: true, intraState: true })).toThrow(
      InvoiceInputError,
    )
    expect(() => computeInvoice(lines as never, { chargesGst: true, intraState: true })).toThrow(
      message,
    )
  })
})

describe('numbering', () => {
  it('uses the April–March financial year', () => {
    expect(financialYear(new Date(2026, 11, 13))).toBe('2026-27')
    expect(financialYear(new Date(2027, 2, 31))).toBe('2026-27')
    expect(financialYear(new Date(2027, 3, 1))).toBe('2027-28')
    expect(financialYear(new Date(2099, 5, 1))).toBe('2099-00')
  })

  it('formats a GST-compliant number of at most 16 characters', () => {
    const n = formatInvoiceNumber('ABCDE', '2026-27', 1)
    expect(n).toBe('ABCDE/26-27/0001')
    expect(n.length).toBeLessThanOrEqual(16)
    expect(formatInvoiceNumber('PI', '2026-27', 42)).toBe('PI/26-27/0042')
  })
})

describe('money formatting', () => {
  it('uses Indian digit grouping', () => {
    expect(formatRupees(12345650)).toBe('₹1,23,456.50')
    expect(formatRupees(-10)).toBe('-₹0.10')
  })

  it('writes amounts in words with lakh and crore', () => {
    expect(integerToIndianWords(0)).toBe('Zero')
    expect(integerToIndianWords(1_20_050)).toBe('One Lakh Twenty Thousand Fifty')
    expect(integerToIndianWords(15_00_00_000)).toBe('Fifteen Crore')
    expect(integerToIndianWords(1500_00_00_000)).toBe('One Thousand Five Hundred Crore')
    expect(amountInWords(209800)).toBe('Rupees Two Thousand Ninety Eight Only')
    expect(amountInWords(100050)).toBe('Rupees One Thousand and Fifty Paise Only')
  })
})

describe('GSTIN', () => {
  it('accepts the widely published sample GSTIN', () => {
    expect(isValidGstin('27AAPFU0939F1ZV')).toBe(true)
    expect(isValidGstin('27AAPFU0939F1ZA')).toBe(false)
  })

  it('accepts a GSTIN with a correct check digit', () => {
    const first14 = '27AAPFU0939F1Z'
    const gstin = first14 + gstinCheckChar(first14)
    expect(isValidGstin(gstin)).toBe(true)
    expect(isValidGstin(gstin.toLowerCase().replace(/(.{5})/, '$1 '))).toBe(true)
    expect(gstinStateCode(gstin)).toBe('27')
  })

  it('rejects a wrong check digit, bad shape, or unknown state', () => {
    const first14 = '27AAPFU0939F1Z'
    const good = gstinCheckChar(first14)
    const bad = good === 'A' ? 'B' : 'A'
    expect(isValidGstin(first14 + bad)).toBe(false)
    expect(isValidGstin('27AAPFU0939F1')).toBe(false)
    expect(isValidGstin('99AAPFU0939F1Z' + gstinCheckChar('99AAPFU0939F1Z'))).toBe(false)
  })

  it('normalizes spacing and case', () => {
    expect(normalizeGstin(' 27aapfu 0939f1zv ')).toBe('27AAPFU0939F1ZV')
  })
})

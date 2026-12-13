// ============================================================
// Invoice maths for Indian GST.
//
// All money is handled in integer paise so totals never drift by a
// paisa through floating point. Each line is rounded once, totals are
// sums of rounded lines (so the printed lines always add up), and the
// grand total is rounded to the nearest rupee with a "Round off" line,
// as Indian invoices conventionally show.
//
// Tax split: same state for seller and place of supply → CGST + SGST
// (half each); different states → IGST. A seller without a GSTIN can't
// charge GST, so a plain `invoice` carries no tax at all.
// ============================================================

export type InvoiceKind = 'proforma' | 'tax_invoice' | 'invoice'

export const INVOICE_KIND_TITLES: Record<InvoiceKind, string> = {
  proforma: 'Proforma Invoice',
  tax_invoice: 'Tax Invoice',
  invoice: 'Invoice',
}

export interface InvoiceLineInput {
  description: string
  sku?: string | null
  hsnSac?: string | null
  unit?: string | null
  /** Up to 3 decimals (e.g. 1.5 kg). */
  quantity: number
  /** Rupees, per unit. */
  unitPrice: number
  /** Percent, 0–40. */
  gstRate: number
  /** True when `unitPrice` already includes GST. */
  priceIncludesGst?: boolean
  /** Rupees off this line (before tax). */
  discount?: number
}

export interface InvoiceLine {
  description: string
  sku: string | null
  hsnSac: string | null
  unit: string
  quantity: number
  unitPricePaise: number
  discountPaise: number
  gstRate: number
  taxablePaise: number
  cgstPaise: number
  sgstPaise: number
  igstPaise: number
  totalPaise: number
}

export interface InvoiceTotals {
  lines: InvoiceLine[]
  /** True → CGST + SGST; false → IGST. */
  intraState: boolean
  /** Whether GST applies at all (false for a plain `invoice`). */
  chargesGst: boolean
  taxablePaise: number
  cgstPaise: number
  sgstPaise: number
  igstPaise: number
  roundOffPaise: number
  grandTotalPaise: number
}

export class InvoiceInputError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'InvoiceInputError'
  }
}

export const toPaise = (rupees: number): number => Math.round(rupees * 100)

const MAX_LINES = 50
const MAX_LINE_PAISE = 10_000_000_000 // ₹10 crore per line

/** Reject malformed lines with a message an agent can act on. */
export function validateLines(lines: InvoiceLineInput[]): void {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new InvoiceInputError('Add at least one item')
  }
  if (lines.length > MAX_LINES) {
    throw new InvoiceInputError(`An invoice can have at most ${MAX_LINES} items`)
  }
  lines.forEach((l, i) => {
    const n = i + 1
    if (!l.description || !l.description.trim()) {
      throw new InvoiceInputError(`Item ${n}: description is required`)
    }
    if (!Number.isFinite(l.quantity) || l.quantity <= 0) {
      throw new InvoiceInputError(`Item ${n}: quantity must be more than 0`)
    }
    if (Math.round(l.quantity * 1000) !== l.quantity * 1000) {
      throw new InvoiceInputError(`Item ${n}: quantity can have at most 3 decimals`)
    }
    if (!Number.isFinite(l.unitPrice) || l.unitPrice < 0) {
      throw new InvoiceInputError(`Item ${n}: price can't be negative`)
    }
    if (!Number.isFinite(l.gstRate) || l.gstRate < 0 || l.gstRate > 40) {
      throw new InvoiceInputError(`Item ${n}: GST rate must be between 0 and 40%`)
    }
    const discount = l.discount ?? 0
    if (!Number.isFinite(discount) || discount < 0) {
      throw new InvoiceInputError(`Item ${n}: discount can't be negative`)
    }
    if (l.hsnSac && !/^[0-9]{4,8}$/.test(l.hsnSac)) {
      throw new InvoiceInputError(`Item ${n}: HSN/SAC must be 4–8 digits`)
    }
    const gross = Math.round(l.quantity * toPaise(l.unitPrice))
    if (toPaise(discount) > gross) {
      throw new InvoiceInputError(`Item ${n}: discount is more than the item amount`)
    }
    if (gross > MAX_LINE_PAISE) {
      throw new InvoiceInputError(`Item ${n}: amount is too large`)
    }
  })
}

/**
 * Compute every line and total for an invoice.
 *
 * @param chargesGst false for a seller without a GSTIN (plain invoice):
 *   prices are taken as final and no tax is added or extracted.
 * @param intraState seller's state === place of supply.
 */
export function computeInvoice(
  inputs: InvoiceLineInput[],
  opts: { chargesGst: boolean; intraState: boolean },
): InvoiceTotals {
  validateLines(inputs)
  const { chargesGst, intraState } = opts

  const lines: InvoiceLine[] = inputs.map((l) => {
    const unitPricePaise = toPaise(l.unitPrice)
    const discountPaise = toPaise(l.discount ?? 0)
    const net = Math.round(l.quantity * unitPricePaise) - discountPaise
    const rate = chargesGst ? l.gstRate : 0

    let taxable: number
    let tax: number
    if (rate === 0) {
      taxable = net
      tax = 0
    } else if (l.priceIncludesGst) {
      taxable = Math.round((net * 100) / (100 + rate))
      tax = net - taxable
    } else {
      taxable = net
      tax = Math.round((taxable * rate) / 100)
    }

    // CGST gets the odd paisa so CGST + SGST always equals the line tax.
    const cgst = intraState ? Math.ceil(tax / 2) : 0
    const sgst = intraState ? tax - cgst : 0
    const igst = intraState ? 0 : tax

    return {
      description: l.description.trim(),
      sku: l.sku?.trim() || null,
      hsnSac: l.hsnSac?.trim() || null,
      unit: l.unit?.trim() || 'pcs',
      quantity: l.quantity,
      unitPricePaise,
      discountPaise,
      gstRate: rate,
      taxablePaise: taxable,
      cgstPaise: cgst,
      sgstPaise: sgst,
      igstPaise: igst,
      totalPaise: taxable + tax,
    }
  })

  const sum = (pick: (l: InvoiceLine) => number) => lines.reduce((acc, l) => acc + pick(l), 0)
  const taxablePaise = sum((l) => l.taxablePaise)
  const cgstPaise = sum((l) => l.cgstPaise)
  const sgstPaise = sum((l) => l.sgstPaise)
  const igstPaise = sum((l) => l.igstPaise)
  const exact = taxablePaise + cgstPaise + sgstPaise + igstPaise
  const grandTotalPaise = Math.round(exact / 100) * 100

  return {
    lines,
    intraState,
    chargesGst,
    taxablePaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    roundOffPaise: grandTotalPaise - exact,
    grandTotalPaise,
  }
}

/** Indian financial year (April–March) for a date: 2026-12-13 → "2026-27". */
export function financialYear(date: Date): string {
  const y = date.getFullYear()
  const start = date.getMonth() >= 3 ? y : y - 1
  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
}

/**
 * Printed invoice number: PREFIX/YY-YY/NNNN, e.g. "INV/26-27/0001".
 * Proformas use their own "PI" series so they never use up a tax-invoice
 * number (GST needs tax invoices numbered consecutively).
 * At most 5 + 1 + 5 + 1 + 4 = 16 characters (the GST limit) up to 9999
 * invoices a year; beyond that the serial simply grows.
 */
export function formatInvoiceNumber(prefix: string, fy: string, serial: number): string {
  const short = `${fy.slice(2, 4)}-${fy.slice(5, 7)}`
  return `${prefix}/${short}/${String(serial).padStart(4, '0')}`
}

/** "₹1,23,456.50" with Indian digit grouping. */
export function formatRupees(paise: number): string {
  const sign = paise < 0 ? '-' : ''
  const value = Math.abs(paise) / 100
  return `${sign}₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

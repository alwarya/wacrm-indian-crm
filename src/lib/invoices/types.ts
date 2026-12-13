import type { InvoiceKind, InvoiceTotals } from './gst'

/** A party as printed on the invoice (snapshot, not a live record). */
export interface InvoiceParty {
  name: string
  address?: string | null
  phone?: string | null
  email?: string | null
  gstin?: string | null
  stateCode?: string | null
  stateName?: string | null
}

export interface InvoiceSeller extends InvoiceParty {
  bankDetails?: string | null
  upiId?: string | null
  terms?: string | null
}

/** Everything needed to render one invoice. */
export interface InvoiceDocument {
  kind: InvoiceKind
  number: string
  /** YYYY-MM-DD */
  issueDate: string
  seller: InvoiceSeller
  buyer: InvoiceParty
  placeOfSupply: { code: string; name: string } | null
  totals: InvoiceTotals
  notes?: string | null
}

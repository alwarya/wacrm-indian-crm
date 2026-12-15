import { computeInvoice, financialYear } from '@/lib/invoices/gst'
import { gstStateName, gstinStateCode } from '@/lib/invoices/states'
import type { InvoiceDocument } from '@/lib/invoices/types'
import { BUSINESS, businessName } from '@/lib/legal/business'

/** FolloUp's state for place of supply (Nagpur, Maharashtra). */
const SELLER_STATE_CODE = '27'

export interface PaidPayment {
  id: string
  kind: 'plan' | 'credits'
  planId: string | null
  termMonths: number | null
  credits: number
  amountPaise: number
  paidAt: string
  /** The gateway's payment/transaction id (column name is historical). */
  razorpayPaymentId: string | null
  /** Which gateway took it; older payments are Razorpay. */
  gateway?: 'phonepe' | 'razorpay'
}

export interface PaymentBuyer {
  name: string
  address?: string | null
  gstin?: string | null
  stateCode?: string | null
  phone?: string | null
  email?: string | null
}

const PLAN_NAMES: Record<string, string> = { pro: 'Pro', enterprise: 'Enterprise' }

/** Stable invoice number for a payment: FU/2026-27/1A2B3C4D. */
export function paymentInvoiceNumber(p: Pick<PaidPayment, 'id' | 'paidAt'>): string {
  return `FU/${financialYear(new Date(p.paidAt))}/${p.id.replace(/-/g, '').slice(0, 8).toUpperCase()}`
}

/**
 * The invoice FolloUp issues for one paid order. FolloUp isn't
 * registered under GST, so it is a plain invoice with no GST, and says
 * so. When FolloUp registers, add its GSTIN to BUSINESS and switch this
 * to a tax invoice.
 */
export function buildPaymentInvoice(p: PaidPayment, buyer: PaymentBuyer): InvoiceDocument {
  const description =
    p.kind === 'plan'
      ? `${BUSINESS.brandName} ${PLAN_NAMES[p.planId ?? ''] ?? 'plan'} plan, ${p.termMonths ?? 1} month${(p.termMonths ?? 1) === 1 ? '' : 's'} (prepaid)` +
        (p.credits > 0 ? `, includes ${p.credits.toLocaleString('en-IN')} conversation credits` : '')
      : `${p.credits.toLocaleString('en-IN')} conversation credits`
  const totals = computeInvoice(
    [{ description, quantity: 1, unitPrice: p.amountPaise / 100, gstRate: 0, unit: 'NOS' }],
    { chargesGst: false, intraState: true },
  )
  const buyerState = (buyer.gstin ? gstinStateCode(buyer.gstin) : null) ?? buyer.stateCode ?? null
  return {
    kind: 'invoice',
    number: paymentInvoiceNumber(p),
    issueDate: p.paidAt.slice(0, 10),
    seller: {
      name: businessName(),
      address: BUSINESS.address || null,
      phone: BUSINESS.supportPhone || null,
      email: BUSINESS.supportEmail || null,
      gstin: BUSINESS.gstin || null,
      stateCode: SELLER_STATE_CODE,
      stateName: gstStateName(SELLER_STATE_CODE),
      terms: 'Refunds as per our Refund and Cancellation Policy on our website.',
    },
    buyer: {
      name: buyer.name,
      address: buyer.address ?? null,
      gstin: buyer.gstin ?? null,
      phone: buyer.phone ?? null,
      email: buyer.email ?? null,
      stateCode: buyerState,
      stateName: gstStateName(buyerState),
    },
    placeOfSupply: buyerState ? { code: buyerState, name: gstStateName(buyerState) ?? buyerState } : null,
    totals,
    notes:
      (BUSINESS.gstin ? '' : `${businessName()} is not registered under GST, so no GST is charged. `) +
      `Paid online via ${p.gateway === 'phonepe' ? 'PhonePe' : 'Razorpay'}${p.razorpayPaymentId ? ` (payment ID ${p.razorpayPaymentId})` : ''}.`,
  }
}

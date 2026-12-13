import { describe, expect, it } from 'vitest'
import { renderInvoicePdf } from '@/lib/invoices/pdf'
import { buildPaymentInvoice, paymentInvoiceNumber } from './payment-invoice'

const payment = {
  id: '1a2b3c4d-0000-4000-8000-000000000000',
  kind: 'plan' as const,
  planId: 'pro',
  termMonths: 3,
  credits: 3000,
  amountPaise: 275100,
  paidAt: '2026-12-13T10:00:00Z',
  razorpayPaymentId: 'pay_ABC123',
}

describe('payment invoices', () => {
  it('numbers by financial year and payment id', () => {
    expect(paymentInvoiceNumber(payment)).toBe('FU/2026-27/1A2B3C4D')
  })

  it('charges no GST and says why while FolloUp is unregistered', () => {
    const doc = buildPaymentInvoice(payment, { name: 'Nagpur Watches', stateCode: '27' })
    expect(doc.kind).toBe('invoice')
    expect(doc.totals.grandTotalPaise).toBe(275100)
    expect(doc.seller.name).toBe('FolloUp')
    expect(doc.seller.gstin).toBeNull()
    expect(doc.notes).toMatch(/not registered under GST/)
    expect(doc.notes).toMatch(/pay_ABC123/)
  })

  it('renders a PDF', async () => {
    const pdf = await renderInvoicePdf(buildPaymentInvoice({ ...payment, kind: 'credits', planId: null, termMonths: null, credits: 5000, amountPaise: 100000 }, { name: 'Nagpur Watches' }))
    expect(Buffer.from(pdf.slice(0, 5)).toString()).toBe('%PDF-')
  })
})

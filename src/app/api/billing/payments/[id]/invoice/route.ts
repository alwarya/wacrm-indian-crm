import { NextResponse } from 'next/server'
import { gatewayOfOrder } from '@/lib/billing/gateway'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { buildPaymentInvoice, paymentInvoiceNumber } from '@/lib/billing/payment-invoice'
import { renderInvoicePdf } from '@/lib/invoices/pdf'

/** PDF invoice for one of the caller's paid orders (Billing → Invoices). */
export async function GET(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params
    const { supabase, accountId } = await getCurrentAccount()

    const [{ data: pay }, { data: acct }] = await Promise.all([
      supabase
        .from('payments')
        .select('id, kind, plan_id, term_months, credits, amount_paise, paid_at, razorpay_order_id, razorpay_payment_id, status')
        .eq('id', id)
        .eq('account_id', accountId)
        .maybeSingle(),
      supabase
        .from('accounts')
        .select('name, invoice_legal_name, invoice_address, invoice_state_code, gstin, invoice_phone, invoice_email')
        .eq('id', accountId)
        .maybeSingle(),
    ])
    if (!pay || pay.status !== 'paid' || !pay.paid_at) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const payment = {
      id: pay.id as string,
      kind: pay.kind as 'plan' | 'credits',
      planId: (pay.plan_id as string | null) ?? null,
      termMonths: (pay.term_months as number | null) ?? null,
      credits: pay.credits as number,
      amountPaise: pay.amount_paise as number,
      paidAt: pay.paid_at as string,
      razorpayPaymentId: (pay.razorpay_payment_id as string | null) ?? null,
      gateway: gatewayOfOrder(pay.razorpay_order_id as string | null),
    }
    const doc = buildPaymentInvoice(payment, {
      name: (acct?.invoice_legal_name as string | null) || (acct?.name as string | null) || 'Customer',
      address: (acct?.invoice_address as string | null) ?? null,
      gstin: (acct?.gstin as string | null) ?? null,
      stateCode: (acct?.invoice_state_code as string | null) ?? null,
      phone: (acct?.invoice_phone as string | null) ?? null,
      email: (acct?.invoice_email as string | null) ?? null,
    })
    const pdf = await renderInvoicePdf(doc)
    const filename = `${paymentInvoiceNumber(payment).replace(/\//g, '-')}.pdf`
    return new NextResponse(Buffer.from(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${filename}"`,
        'Cache-Control': 'private, no-store',
      },
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}

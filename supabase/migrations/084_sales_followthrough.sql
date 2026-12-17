-- ============================================================
-- 084: quote follow-ups, handover summaries, and who still owes
-- ============================================================
-- Three gaps small shops still fill by hand:
--
-- 1. Chasing a quote. When a proforma (quote) goes out, a follow-up
--    task is created for the date staff pick (default: tomorrow), linked
--    to the quote so "Resend quote" can attach the same PDF. A customer
--    reply like "not now, March" moves that task instead of nagging daily.
--    -> follow_up_tasks.invoice_id
--
-- 2. Handing a chat to a person. When staff press Take over (or the bot
--    hands off), a 2-3 line summary of the chat is written: what the
--    customer wants, what has been tried, what is still missing. Kept
--    apart from ai_handoff_summary, which also means "the bot asked for
--    a human" (Needs human badge, dashboard count).
--    -> conversations.handover_summary, handover_summary_at
--
-- 3. Knowing who has paid. Every UPI payment link and every tax invoice
--    sent from the inbox is recorded as a pending payment until staff
--    mark it paid. A customer saying "paid" or sending a payment
--    screenshot flags it ("customer says paid") for a one-tap check; it
--    is never marked paid on the customer's word alone.
--    -> payment_requests
--
-- Every statement is guarded so the migration can be re-run safely.
-- ============================================================

-- ---------- 1. Quote follow-ups ----------------------------------------
ALTER TABLE public.follow_up_tasks
  ADD COLUMN IF NOT EXISTS invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_follow_up_tasks_open_quote
  ON public.follow_up_tasks(account_id, contact_id)
  WHERE status = 'open' AND invoice_id IS NOT NULL;

-- ---------- 2. Handover summary -----------------------------------------
ALTER TABLE public.conversations
  ADD COLUMN IF NOT EXISTS handover_summary TEXT,
  ADD COLUMN IF NOT EXISTS handover_summary_at TIMESTAMPTZ;

-- ---------- 3. Who still owes -------------------------------------------
CREATE TABLE IF NOT EXISTS public.payment_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES public.accounts(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES public.contacts(id) ON DELETE SET NULL,
  conversation_id UUID REFERENCES public.conversations(id) ON DELETE SET NULL,
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
  -- 'upi_link' (Payment link from the inbox) or 'invoice' (a sent tax invoice).
  source TEXT NOT NULL DEFAULT 'upi_link' CHECK (source IN ('upi_link', 'invoice', 'manual')),
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  note TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'cancelled')),
  -- Set when the customer wrote "paid" or sent what looks like a payment
  -- receipt. A hint for staff, never proof.
  customer_says_paid_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  paid_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  last_reminded_at TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT payment_requests_paid_has_time CHECK (status <> 'paid' OR paid_at IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS idx_payment_requests_pending
  ON public.payment_requests(account_id, created_at DESC)
  WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_payment_requests_contact
  ON public.payment_requests(contact_id)
  WHERE contact_id IS NOT NULL;
-- One payment record per invoice: re-sending the same invoice must not
-- double what the customer owes.
CREATE UNIQUE INDEX IF NOT EXISTS uq_payment_requests_invoice
  ON public.payment_requests(invoice_id)
  WHERE invoice_id IS NOT NULL;

ALTER TABLE public.payment_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS payment_requests_select ON public.payment_requests;
DROP POLICY IF EXISTS payment_requests_insert ON public.payment_requests;
DROP POLICY IF EXISTS payment_requests_update ON public.payment_requests;
DROP POLICY IF EXISTS payment_requests_delete ON public.payment_requests;
-- Any member can record and settle payments from the inbox; only admins delete.
CREATE POLICY payment_requests_select ON public.payment_requests FOR SELECT
  USING (is_account_member(account_id));
CREATE POLICY payment_requests_insert ON public.payment_requests FOR INSERT
  WITH CHECK (is_account_member(account_id));
CREATE POLICY payment_requests_update ON public.payment_requests FOR UPDATE
  USING (is_account_member(account_id));
CREATE POLICY payment_requests_delete ON public.payment_requests FOR DELETE
  USING (is_account_member(account_id, 'admin'));

-- Keep updated_at honest without every caller remembering it.
CREATE OR REPLACE FUNCTION public.payment_requests_touch()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS payment_requests_touch ON public.payment_requests;
CREATE TRIGGER payment_requests_touch
  BEFORE UPDATE ON public.payment_requests
  FOR EACH ROW EXECUTE FUNCTION public.payment_requests_touch();

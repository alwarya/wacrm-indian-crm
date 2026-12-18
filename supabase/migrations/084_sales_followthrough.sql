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

-- The Payments page updates live when a chat records a payment or a
-- customer writes "paid".
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime')
     AND NOT EXISTS (
       SELECT 1 FROM pg_publication_tables
       WHERE pubname = 'supabase_realtime' AND tablename = 'payment_requests'
     ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.payment_requests;
  END IF;
END $$;


-- ---------- 4. redeem_invitation ---------------------------------------
-- redeem_invitation deletes the caller's old account when it is empty;
-- an account with payment requests is not empty. Same body as 075 plus
-- the payment_requests check.
CREATE OR REPLACE FUNCTION public.redeem_invitation(
  p_token_hash TEXT
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_caller_id UUID := auth.uid();
  v_inv account_invitations%ROWTYPE;
  v_old_account_id UUID;
  v_old_account_owner UUID;
  v_has_other_members BOOLEAN;
  v_has_data BOOLEAN;
BEGIN
  IF v_caller_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_inv
  FROM account_invitations
  WHERE token_hash = p_token_hash
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invitation not found' USING ERRCODE = '22023';
  END IF;
  IF v_inv.accepted_at IS NOT NULL THEN
    RAISE EXCEPTION 'Invitation has already been redeemed'
      USING ERRCODE = '22023';
  END IF;
  IF v_inv.expires_at <= NOW() THEN
    RAISE EXCEPTION 'Invitation has expired' USING ERRCODE = '22023';
  END IF;

  SELECT p.account_id, a.owner_user_id
  INTO v_old_account_id, v_old_account_owner
  FROM profiles p
  JOIN accounts a ON a.id = p.account_id
  WHERE p.user_id = v_caller_id
  FOR UPDATE OF p, a;

  IF v_old_account_id IS NULL THEN
    RAISE EXCEPTION 'Caller has no profile' USING ERRCODE = '42501';
  END IF;

  IF v_old_account_id = v_inv.account_id THEN
    RAISE EXCEPTION 'You are already a member of this account'
      USING ERRCODE = '23505';
  END IF;

  IF v_old_account_owner <> v_caller_id THEN
    RAISE EXCEPTION 'You are already in a shared account; sign up with a different email to join this one'
      USING ERRCODE = '23505';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE account_id = v_old_account_id
      AND user_id <> v_caller_id
  ) INTO v_has_other_members;

  IF v_has_other_members THEN
    RAISE EXCEPTION 'Your account has other members; remove them or transfer ownership before joining another account'
      USING ERRCODE = '23505';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM contacts WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM conversations WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM broadcasts WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automations WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automation_logs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automation_pending_executions WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM flows WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM flow_runs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM pipelines WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM deals WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM message_templates WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM tags WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM custom_fields WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM contact_notes WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM whatsapp_config WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM api_keys WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM webhook_endpoints WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM quick_replies WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM notifications WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_configs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_knowledge_documents WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_knowledge_chunks WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_usage_log WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM follow_up_tasks WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM activity_logs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM lead_sources WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM products WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM invoices WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM invoice_counters WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM credit_transactions WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM payments WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM payment_requests WHERE account_id = v_old_account_id
    LIMIT 1
  ) INTO v_has_data;

  IF v_has_data THEN
    RAISE EXCEPTION 'Your account already contains data; sign up with a different email to join this one'
      USING ERRCODE = '23505';
  END IF;

  UPDATE profiles
  SET account_id = v_inv.account_id,
      account_role = v_inv.role
  WHERE user_id = v_caller_id;

  UPDATE account_invitations
  SET accepted_at = NOW(),
      accepted_by_user_id = v_caller_id
  WHERE id = v_inv.id;

  DELETE FROM accounts WHERE id = v_old_account_id;

  RETURN v_inv.account_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.redeem_invitation(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.redeem_invitation(text) TO authenticated, service_role;

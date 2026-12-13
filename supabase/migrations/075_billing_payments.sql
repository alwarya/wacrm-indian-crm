-- ============================================================
-- 075_billing_payments.sql — Paid plans and credit top-ups (Razorpay)
--
-- Payments are one-time Razorpay orders, prepaid for a plan term
-- (1, 3 or 12 months) or for a pack of conversation credits.
--
--   - accounts.plan_id / plan_expires_at: the paid plan and when it
--     ends. Past the end date (or NULL) the account is on Starter.
--   - payments: one row per Razorpay order. The app creates it with
--     the amount it computed server-side; Razorpay's order id is the
--     link back. Status goes created -> paid exactly once.
--   - fulfil_payment(): marks an order paid and delivers it in the
--     same transaction (extends the plan, adds credits). Called from
--     both the checkout callback and Razorpay's webhook; whichever
--     arrives second is a no-op.
--
-- Clients can read their own payments; only the service role writes.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS plan_id TEXT NOT NULL DEFAULT 'starter',
  ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMPTZ;

ALTER TABLE accounts DROP CONSTRAINT IF EXISTS accounts_plan_id_valid;
ALTER TABLE accounts ADD CONSTRAINT accounts_plan_id_valid
  CHECK (plan_id IN ('starter', 'pro', 'enterprise'));

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  -- Who started the checkout (for the receipt); kept if they leave.
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  kind TEXT NOT NULL CHECK (kind IN ('plan', 'credits')),
  plan_id TEXT CHECK (plan_id IS NULL OR plan_id IN ('pro', 'enterprise')),
  term_months INTEGER CHECK (term_months IS NULL OR term_months IN (1, 3, 12)),
  -- Credits delivered on payment: the pack size, or a plan's free credits.
  credits INTEGER NOT NULL DEFAULT 0 CHECK (credits >= 0),
  amount_paise INTEGER NOT NULL CHECK (amount_paise >= 100),
  currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  razorpay_order_id TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  CHECK (kind <> 'plan' OR (plan_id IS NOT NULL AND term_months IS NOT NULL)),
  CHECK (kind <> 'credits' OR (plan_id IS NULL AND credits > 0))
);

CREATE INDEX IF NOT EXISTS idx_payments_account_created
  ON payments(account_id, created_at DESC);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS payments_select ON payments;
CREATE POLICY payments_select ON payments
  FOR SELECT USING (is_account_member(account_id));
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON payments FROM anon, authenticated;

-- Ledger: purchased credits and a plan's included credits, each tied
-- to the payment that delivered them (once per payment).
ALTER TABLE credit_transactions
  ADD COLUMN IF NOT EXISTS payment_id UUID REFERENCES payments(id) ON DELETE SET NULL;
ALTER TABLE credit_transactions DROP CONSTRAINT IF EXISTS credit_transactions_kind_check;
ALTER TABLE credit_transactions ADD CONSTRAINT credit_transactions_kind_check
  CHECK (kind IN ('referral_reward', 'adjustment', 'purchase', 'plan_credits'));
CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_transactions_one_per_payment
  ON credit_transactions(payment_id)
  WHERE payment_id IS NOT NULL;

-- Marks the order paid and delivers it. Returns true only for the call
-- that did the delivery. Refuses an amount that differs from the one
-- the app stored when it created the order.
CREATE OR REPLACE FUNCTION public.fulfil_payment(
  p_order_id TEXT,
  p_payment_id TEXT,
  p_amount_paise INTEGER
) RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_pay payments%ROWTYPE;
  v_plan TEXT;
  v_expires TIMESTAMPTZ;
BEGIN
  IF coalesce(auth.role(), '') <> 'service_role' THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_pay FROM payments WHERE razorpay_order_id = p_order_id FOR UPDATE;
  IF NOT FOUND OR v_pay.status = 'paid' THEN
    RETURN FALSE;
  END IF;
  IF p_amount_paise IS DISTINCT FROM v_pay.amount_paise THEN
    RAISE EXCEPTION 'Paid amount % does not match order amount %', p_amount_paise, v_pay.amount_paise
      USING ERRCODE = '22023';
  END IF;

  UPDATE payments
     SET status = 'paid', razorpay_payment_id = p_payment_id, paid_at = NOW()
   WHERE id = v_pay.id;

  IF v_pay.kind = 'plan' THEN
    SELECT plan_id, plan_expires_at INTO v_plan, v_expires
      FROM accounts WHERE id = v_pay.account_id FOR UPDATE;
    -- Renewing the same plan extends it; a different plan starts now.
    UPDATE accounts
       SET plan_id = v_pay.plan_id,
           plan_expires_at =
             (CASE WHEN v_plan = v_pay.plan_id AND v_expires > NOW() THEN v_expires ELSE NOW() END)
             + make_interval(months => v_pay.term_months)
     WHERE id = v_pay.account_id;
  END IF;

  IF v_pay.credits > 0 THEN
    INSERT INTO credit_transactions (account_id, amount, kind, payment_id)
    VALUES (
      v_pay.account_id,
      v_pay.credits,
      CASE WHEN v_pay.kind = 'plan' THEN 'plan_credits' ELSE 'purchase' END,
      v_pay.id
    )
    ON CONFLICT (payment_id) WHERE payment_id IS NOT NULL DO NOTHING;
  END IF;

  RETURN TRUE;
END;
$$;

REVOKE ALL ON FUNCTION public.fulfil_payment(TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.fulfil_payment(TEXT, TEXT, INTEGER) TO service_role;

-- redeem_invitation deletes the caller's old account when it is empty;
-- an account with payments is not empty.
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

REVOKE ALL ON FUNCTION public.redeem_invitation(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.redeem_invitation(TEXT) TO authenticated;

-- ============================================================
-- 073_credit_ledger.sql — Conversation credits ledger
--
-- Every change to an account's credit balance is one row in
-- credit_transactions (positive = credits added, negative = spent).
-- The balance is the sum of the rows; rows are never updated.
--
-- Referral rewards: when a new account claims a referral code,
-- claim_referral() records who referred it AND credits the referrer
-- in the same transaction. A partial unique index makes the reward
-- once-only per referred account, so retries cannot double-credit.
--
-- Clients can only read their own account's rows (RLS). Writes go
-- through claim_referral(), which only the service role may run.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

CREATE TABLE IF NOT EXISTS credit_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  -- Credits added (> 0) or spent (< 0).
  amount INTEGER NOT NULL CHECK (amount <> 0),
  -- referral_reward: a business signed up with this account's code.
  -- adjustment: a manual correction by WACRM support.
  kind TEXT NOT NULL CHECK (kind IN ('referral_reward', 'adjustment')),
  -- For referral_reward: the account that signed up.
  referred_account_id UUID REFERENCES accounts(id) ON DELETE SET NULL,
  note TEXT CHECK (note IS NULL OR length(note) <= 200),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (kind <> 'referral_reward' OR amount > 0)
);

CREATE INDEX IF NOT EXISTS idx_credit_transactions_account_created
  ON credit_transactions(account_id, created_at DESC);

-- One reward per referred business, ever.
CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_transactions_one_reward
  ON credit_transactions(referred_account_id)
  WHERE kind = 'referral_reward';

ALTER TABLE credit_transactions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS credit_transactions_select ON credit_transactions;
-- Read-only for members; no insert/update/delete policies on purpose.
CREATE POLICY credit_transactions_select ON credit_transactions
  FOR SELECT USING (is_account_member(account_id));

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON credit_transactions FROM anon, authenticated;

-- Balance of an account the caller can see (RLS applies: SECURITY INVOKER).
CREATE OR REPLACE FUNCTION public.account_credit_balance(p_account_id UUID)
RETURNS BIGINT
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT coalesce(sum(amount), 0)::BIGINT
    FROM credit_transactions
   WHERE account_id = p_account_id;
$$;

REVOKE ALL ON FUNCTION public.account_credit_balance(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.account_credit_balance(UUID) TO authenticated, service_role;

-- Records that p_account_id signed up with p_code and credits the
-- referrer p_reward credits, atomically. Returns true only when this
-- call made the claim. Refuses: an already-referred account, an
-- account older than 7 days, an unknown code, or the caller's own code.
CREATE OR REPLACE FUNCTION public.claim_referral(
  p_account_id UUID,
  p_code TEXT,
  p_reward INTEGER
) RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_created_at TIMESTAMPTZ;
  v_referred_by UUID;
  v_referrer UUID;
BEGIN
  IF coalesce(auth.role(), '') <> 'service_role' THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;
  IF p_reward IS NULL OR p_reward <= 0 THEN
    RAISE EXCEPTION 'Reward must be positive' USING ERRCODE = '22023';
  END IF;

  SELECT created_at, referred_by INTO v_created_at, v_referred_by
    FROM accounts WHERE id = p_account_id
     FOR UPDATE;
  IF NOT FOUND OR v_referred_by IS NOT NULL
     OR v_created_at < NOW() - INTERVAL '7 days' THEN
    RETURN FALSE;
  END IF;

  SELECT id INTO v_referrer
    FROM accounts WHERE referral_code = upper(trim(p_code));
  IF v_referrer IS NULL OR v_referrer = p_account_id THEN
    RETURN FALSE;
  END IF;

  UPDATE accounts
     SET referred_by = v_referrer, referred_at = NOW()
   WHERE id = p_account_id;

  INSERT INTO credit_transactions (account_id, amount, kind, referred_account_id)
  VALUES (v_referrer, p_reward, 'referral_reward', p_account_id)
  ON CONFLICT (referred_account_id) WHERE kind = 'referral_reward' DO NOTHING;

  RETURN TRUE;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_referral(UUID, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_referral(UUID, TEXT, INTEGER) TO service_role;

-- Credit referrals recorded before the ledger existed (2,000 each,
-- REFERRAL_REWARD_CREDITS in src/lib/referrals/reward.ts).
INSERT INTO credit_transactions (account_id, amount, kind, referred_account_id, created_at)
SELECT a.referred_by, 2000, 'referral_reward', a.id, coalesce(a.referred_at, a.created_at)
  FROM accounts a
 WHERE a.referred_by IS NOT NULL
ON CONFLICT (referred_account_id) WHERE kind = 'referral_reward' DO NOTHING;

-- redeem_invitation deletes the caller's old account when it is empty;
-- an account holding credits is not empty.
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

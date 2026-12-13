-- ============================================================
-- 076_credit_metering_trial.sql — Spend credits, welcome credits, trial
--
-- Credits are spent per conversation: 1 credit (₹0.20) the first time
-- the business messages a customer in any 24-hour window, the same way
-- Meta counts conversations. Further messages to that customer inside
-- the window are free. Enterprise is unlimited and never charged.
--
--   - account_plan(): the plan in force now — a paid plan until it
--     expires, else Pro during the 15-day trial, else Starter.
--   - billed_conversations: when each customer's current window opened.
--   - charge_conversations(account, phones[]): charges every phone with
--     no open window, as ONE ledger row. Broadcasts call it per batch;
--     a trigger on messages calls it for team / AI / flow replies.
--   - New accounts start with a 15-day Pro trial and 100 welcome
--     credits (once per account). Existing accounts get both now.
--
-- The balance may go negative: staff replies by hand are never blocked.
-- The app stops broadcasts and AI auto-replies at a zero balance.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

ALTER TABLE accounts ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMPTZ;

ALTER TABLE credit_transactions DROP CONSTRAINT IF EXISTS credit_transactions_kind_check;
ALTER TABLE credit_transactions ADD CONSTRAINT credit_transactions_kind_check
  CHECK (kind IN ('referral_reward', 'adjustment', 'purchase', 'plan_credits', 'welcome', 'conversation'));
CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_transactions_one_welcome
  ON credit_transactions(account_id)
  WHERE kind = 'welcome';

CREATE OR REPLACE FUNCTION public.account_plan(p_account_id UUID)
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT CASE
    WHEN a.plan_id <> 'starter' AND a.plan_expires_at > NOW() THEN a.plan_id
    WHEN a.trial_ends_at > NOW() THEN 'pro'
    ELSE 'starter'
  END
  FROM accounts a WHERE a.id = p_account_id;
$$;

REVOKE ALL ON FUNCTION public.account_plan(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.account_plan(UUID) TO authenticated, service_role;

-- Usage records, not business data: cascade with the account.
CREATE TABLE IF NOT EXISTS billed_conversations (
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  -- Digits only, e.g. 919876543210.
  phone TEXT NOT NULL CHECK (phone ~ '^[0-9]{6,16}$'),
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (account_id, phone)
);

ALTER TABLE billed_conversations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS billed_conversations_select ON billed_conversations;
CREATE POLICY billed_conversations_select ON billed_conversations
  FOR SELECT USING (is_account_member(account_id));
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON billed_conversations FROM anon, authenticated;

-- Charges 1 credit for each phone with no conversation opened in the
-- last 24 hours, and opens one. Returns the number of credits charged.
CREATE OR REPLACE FUNCTION public.charge_conversations(p_account_id UUID, p_phones TEXT[])
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_charged INTEGER;
BEGIN
  IF p_account_id IS NULL OR p_phones IS NULL OR public.account_plan(p_account_id) = 'enterprise' THEN
    RETURN 0;
  END IF;

  WITH phones AS (
    SELECT DISTINCT regexp_replace(p, '[^0-9]', '', 'g') AS phone
      FROM unnest(p_phones) AS p
  ), opened AS (
    INSERT INTO billed_conversations AS b (account_id, phone, window_started_at)
    SELECT p_account_id, phone, NOW() FROM phones WHERE phone ~ '^[0-9]{6,16}$'
    ON CONFLICT (account_id, phone) DO UPDATE
      SET window_started_at = EXCLUDED.window_started_at
      WHERE b.window_started_at <= NOW() - INTERVAL '24 hours'
    RETURNING 1
  )
  SELECT count(*) INTO v_charged FROM opened;

  IF v_charged > 0 THEN
    INSERT INTO credit_transactions (account_id, amount, kind)
    VALUES (p_account_id, -v_charged, 'conversation');
  END IF;
  RETURN v_charged;
END;
$$;

REVOKE ALL ON FUNCTION public.charge_conversations(UUID, TEXT[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.charge_conversations(UUID, TEXT[]) TO service_role;

-- Every message the business sends from the inbox, AI or a flow.
CREATE OR REPLACE FUNCTION public.charge_conversation_on_message()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_account UUID;
  v_phone TEXT;
BEGIN
  SELECT c.account_id, ct.phone INTO v_account, v_phone
    FROM conversations c JOIN contacts ct ON ct.id = c.contact_id
   WHERE c.id = NEW.conversation_id;
  IF v_account IS NOT NULL AND v_phone IS NOT NULL THEN
    PERFORM public.charge_conversations(v_account, ARRAY[v_phone]);
  END IF;
  RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.charge_conversation_on_message() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS messages_charge_conversation ON messages;
CREATE TRIGGER messages_charge_conversation
  AFTER INSERT ON messages
  FOR EACH ROW
  WHEN (NEW.sender_type IN ('agent', 'bot'))
  EXECUTE FUNCTION public.charge_conversation_on_message();

-- New accounts: 15-day Pro trial and 100 welcome credits.
CREATE OR REPLACE FUNCTION public.start_account_trial()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.trial_ends_at IS NULL THEN
    NEW.trial_ends_at := NOW() + INTERVAL '15 days';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS accounts_start_trial ON accounts;
CREATE TRIGGER accounts_start_trial
  BEFORE INSERT ON accounts
  FOR EACH ROW EXECUTE FUNCTION public.start_account_trial();

CREATE OR REPLACE FUNCTION public.grant_welcome_credits()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO credit_transactions (account_id, amount, kind)
  VALUES (NEW.id, 100, 'welcome')
  ON CONFLICT (account_id) WHERE kind = 'welcome' DO NOTHING;
  RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.grant_welcome_credits() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS accounts_welcome_credits ON accounts;
CREATE TRIGGER accounts_welcome_credits
  AFTER INSERT ON accounts
  FOR EACH ROW EXECUTE FUNCTION public.grant_welcome_credits();

-- Existing accounts: same welcome credits, and a trial from today.
INSERT INTO credit_transactions (account_id, amount, kind)
SELECT id, 100, 'welcome' FROM accounts
ON CONFLICT (account_id) WHERE kind = 'welcome' DO NOTHING;

UPDATE accounts SET trial_ends_at = NOW() + INTERVAL '15 days' WHERE trial_ends_at IS NULL;

-- ============================================================
-- 086_no_per_chat_charge_no_referral_credit.sql
--
-- Owner's final pricing (19 Dec 2026):
--   - No per-chat charge from FolloUp on a paid plan (Dukaan, Badi
--     Dukaan). Chats are still counted on Free / trial accounts, where
--     the 100 welcome credits are the trial's 100 customer chats.
--   - No referral credit. The referral is now cash (₹50 a shop), paid
--     outside the database, so the 20% credit of 081 stops.
--
--   - charge_conversations(): returns 0 and writes nothing for an
--     account on a paid plan that has not expired. Trial and Free
--     accounts are charged as before (076).
--   - referral_cashback_percent(): 0, so grant_referral_reward (081)
--     writes no credit. Credits already granted stay in the ledger.
--
-- Additive in effect: replaces two functions, drops nothing, changes no
-- table or row. Rollback: re-run the two functions from 076 and 081.
--
-- Keep referral_cashback_percent() equal to REFERRAL_CASHBACK_PERCENT
-- in the app (a test checks it).
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

CREATE OR REPLACE FUNCTION public.referral_cashback_percent()
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$ SELECT 0 $$;

-- Charges 1 trial chat for each phone with no conversation opened in the
-- last 24 hours, and opens one. Paid plans are never charged.
CREATE OR REPLACE FUNCTION public.charge_conversations(p_account_id UUID, p_phones TEXT[])
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_charged INTEGER;
BEGIN
  IF p_account_id IS NULL OR p_phones IS NULL THEN
    RETURN 0;
  END IF;
  IF EXISTS (
    SELECT 1 FROM accounts a
     WHERE a.id = p_account_id
       AND a.plan_id IN ('pro', 'enterprise')
       AND a.plan_expires_at > NOW()
  ) THEN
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

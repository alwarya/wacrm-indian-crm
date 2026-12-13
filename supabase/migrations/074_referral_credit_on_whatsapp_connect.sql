-- ============================================================
-- 074_referral_credit_on_whatsapp_connect.sql
--
-- A referral now earns its reward only once the referred business
-- connects WhatsApp, not at sign-up. Signing up still records who
-- referred whom (claim_referral); the credit is written when that
-- account's whatsapp_config row becomes status = 'connected'.
--
-- Why a trigger: WhatsApp can be connected from more than one route
-- (settings save, re-verify, future flows). Crediting on the row
-- change covers all of them. phone_number_id is unique across
-- accounts (migration 013), so each rewarded sign-up needs its own
-- real WhatsApp Business number — throwaway sign-ups earn nothing.
--
-- The reward stays once-only per referred account (the partial
-- unique index from 073), so reconnecting never credits twice.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

-- Credits per rewarded referral. Must equal REFERRAL_REWARD_CREDITS in
-- src/lib/referrals/reward.ts (a test checks it).
CREATE OR REPLACE FUNCTION public.referral_reward_credits()
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$ SELECT 2000 $$;

-- Credits the referrer of p_account_id if that account was referred,
-- has WhatsApp connected and has not been rewarded yet. Returns true
-- only when this call wrote the reward.
CREATE OR REPLACE FUNCTION public.grant_referral_reward(p_account_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_referrer UUID;
  v_rows INTEGER;
BEGIN
  SELECT referred_by INTO v_referrer FROM accounts WHERE id = p_account_id;
  IF v_referrer IS NULL OR v_referrer = p_account_id THEN
    RETURN FALSE;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM whatsapp_config
     WHERE account_id = p_account_id AND status = 'connected'
  ) THEN
    RETURN FALSE;
  END IF;

  INSERT INTO credit_transactions (account_id, amount, kind, referred_account_id)
  VALUES (v_referrer, public.referral_reward_credits(), 'referral_reward', p_account_id)
  ON CONFLICT (referred_account_id) WHERE kind = 'referral_reward' DO NOTHING;
  GET DIAGNOSTICS v_rows = ROW_COUNT;
  RETURN v_rows > 0;
END;
$$;

REVOKE ALL ON FUNCTION public.grant_referral_reward(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.grant_referral_reward(UUID) TO service_role;

CREATE OR REPLACE FUNCTION public.credit_referral_on_whatsapp_connect()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.grant_referral_reward(NEW.account_id);
  RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.credit_referral_on_whatsapp_connect() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS whatsapp_config_credit_referral ON whatsapp_config;
CREATE TRIGGER whatsapp_config_credit_referral
  AFTER INSERT OR UPDATE OF status ON whatsapp_config
  FOR EACH ROW
  WHEN (NEW.status = 'connected')
  EXECUTE FUNCTION public.credit_referral_on_whatsapp_connect();

-- Sign-up now only records the referral. If the account somehow has
-- WhatsApp connected already, it is credited straight away.
DROP FUNCTION IF EXISTS public.claim_referral(UUID, TEXT, INTEGER);

CREATE OR REPLACE FUNCTION public.claim_referral(
  p_account_id UUID,
  p_code TEXT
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

  PERFORM public.grant_referral_reward(p_account_id);
  RETURN TRUE;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_referral(UUID, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_referral(UUID, TEXT) TO service_role;

-- Referred accounts that already have WhatsApp connected and were not
-- rewarded yet (rewards already granted at sign-up under 073 stay).
SELECT public.grant_referral_reward(a.id)
  FROM accounts a
 WHERE a.referred_by IS NOT NULL;

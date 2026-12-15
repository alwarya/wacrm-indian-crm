-- ============================================================
-- 081_referral_cashback_on_first_payment.sql
--
-- Referral reward is now 20% cashback in credits on the referred
-- business's FIRST payment (a plan or a credit pack), instead of a
-- flat 2,000 credits when it connects WhatsApp.
--
--   credits = 20% of the payment / ₹0.20 per credit
--           = 1 credit per rupee paid (₹949 Pro month -> 949 credits,
--             worth ₹189.80).
--
-- Still once per referred account (the partial unique index on
-- credit_transactions(referred_account_id) from 073), so accounts
-- already rewarded under 073/074 are never paid twice.
-- claim_referral (074) keeps calling grant_referral_reward, which now
-- pays out only if the referred account has already paid.
--
-- Keep the percent equal to REFERRAL_CASHBACK_PERCENT and the credit
-- price equal to CREDIT_PRICE_INR in the app (a test checks both).
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

CREATE OR REPLACE FUNCTION public.referral_cashback_percent()
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$ SELECT 20 $$;

-- Credits the referrer of p_account_id with 20% of that account's
-- first paid payment, if it was referred and has paid. Returns true
-- only when this call wrote the reward.
CREATE OR REPLACE FUNCTION public.grant_referral_reward(p_account_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_referrer UUID;
  v_paise INTEGER;
  v_credits INTEGER;
  v_rows INTEGER;
BEGIN
  SELECT referred_by INTO v_referrer FROM accounts WHERE id = p_account_id;
  IF v_referrer IS NULL OR v_referrer = p_account_id THEN
    RETURN FALSE;
  END IF;

  SELECT amount_paise INTO v_paise
    FROM payments
   WHERE account_id = p_account_id AND status = 'paid'
   ORDER BY paid_at, created_at
   LIMIT 1;
  IF v_paise IS NULL THEN
    RETURN FALSE;
  END IF;

  -- One credit costs 20 paise (₹0.20).
  v_credits := floor(v_paise * public.referral_cashback_percent() / 100.0 / 20);
  IF v_credits <= 0 THEN
    RETURN FALSE;
  END IF;

  INSERT INTO credit_transactions (account_id, amount, kind, referred_account_id)
  VALUES (v_referrer, v_credits, 'referral_reward', p_account_id)
  ON CONFLICT (referred_account_id) WHERE kind = 'referral_reward' DO NOTHING;
  GET DIAGNOSTICS v_rows = ROW_COUNT;
  RETURN v_rows > 0;
END;
$$;

REVOKE ALL ON FUNCTION public.grant_referral_reward(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.grant_referral_reward(UUID) TO service_role;

-- Pay the referrer when a payment of the referred account turns paid.
CREATE OR REPLACE FUNCTION public.credit_referral_on_payment()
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

REVOKE ALL ON FUNCTION public.credit_referral_on_payment() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS payments_credit_referral ON payments;
CREATE TRIGGER payments_credit_referral
  AFTER UPDATE OF status ON payments
  FOR EACH ROW
  WHEN (NEW.status = 'paid' AND OLD.status IS DISTINCT FROM 'paid')
  EXECUTE FUNCTION public.credit_referral_on_payment();

-- Connecting WhatsApp no longer earns a reward.
DROP TRIGGER IF EXISTS whatsapp_config_credit_referral ON whatsapp_config;
DROP FUNCTION IF EXISTS public.credit_referral_on_whatsapp_connect();
DROP FUNCTION IF EXISTS public.referral_reward_credits();

-- ============================================================
-- 065_referrals.sql — Referral codes and who-referred-whom
--
-- Each account gets a short shareable code (WA-ABC-1A2B3C). A new
-- account that signed up through a friend's link records that friend's
-- account in referred_by. Rewards are NOT computed here; this only
-- tracks sign-ups so the Invite & Earn page can list them.
--
-- Columns on `accounts` only (no new account-scoped table), so the
-- redeem_invitation guard is unaffected.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS referral_code TEXT,
  ADD COLUMN IF NOT EXISTS referred_by UUID REFERENCES accounts(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS referred_at TIMESTAMPTZ;

CREATE OR REPLACE FUNCTION public.make_referral_code(p_id UUID, p_name TEXT)
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT 'WA-'
    || upper(substr(regexp_replace(coalesce(p_name, ''), '[^A-Za-z]', '', 'g') || 'XXX', 1, 3))
    || '-'
    || upper(substr(md5(p_id::text), 1, 6));
$$;

UPDATE accounts
   SET referral_code = public.make_referral_code(id, name)
 WHERE referral_code IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_referral_code
  ON accounts(referral_code);

CREATE INDEX IF NOT EXISTS idx_accounts_referred_by
  ON accounts(referred_by)
  WHERE referred_by IS NOT NULL;

CREATE OR REPLACE FUNCTION public.set_referral_code()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := public.make_referral_code(NEW.id, NEW.name);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS accounts_set_referral_code ON accounts;
CREATE TRIGGER accounts_set_referral_code
  BEFORE INSERT ON accounts
  FOR EACH ROW EXECUTE FUNCTION public.set_referral_code();

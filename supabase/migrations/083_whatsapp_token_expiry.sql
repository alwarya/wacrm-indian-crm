-- ============================================================
-- 083: when the stored WhatsApp access token expires
-- ============================================================
-- Numbers connected with "Connect with Facebook" (Meta Embedded
-- Signup) get a token that expires after 60 days. We store the expiry
-- Meta reports so Settings can ask the admin to reconnect in time.
-- NULL means it never expires, or we don't know (manual saves).
-- ============================================================

ALTER TABLE public.whatsapp_config
  ADD COLUMN IF NOT EXISTS access_token_expires_at TIMESTAMPTZ;

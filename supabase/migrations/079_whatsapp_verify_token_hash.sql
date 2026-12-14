-- ============================================================
-- 079: keyed hash of the webhook verify token
-- ============================================================
-- The public webhook GET used to decrypt every stored verify token on
-- each request to find a match. It now looks the row up by
-- HMAC-SHA256(ENCRYPTION_KEY, token) instead. Rows saved before this
-- column existed fill it in on their next successful Meta handshake
-- (or the next config save that sets a new token).
-- ============================================================

ALTER TABLE public.whatsapp_config
  ADD COLUMN IF NOT EXISTS verify_token_hash TEXT;

CREATE INDEX IF NOT EXISTS whatsapp_config_verify_token_hash_idx
  ON public.whatsapp_config (verify_token_hash)
  WHERE verify_token_hash IS NOT NULL;

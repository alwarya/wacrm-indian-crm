-- ============================================================
-- 062_account_upi_id.sql — Per-business UPI ID for payment links
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS upi_id TEXT;

ALTER TABLE accounts
  DROP CONSTRAINT IF EXISTS accounts_upi_id_format;

ALTER TABLE accounts
  ADD CONSTRAINT accounts_upi_id_format
  CHECK (upi_id IS NULL OR upi_id ~* '^[a-z0-9._-]{2,64}@[a-z][a-z0-9.-]{1,63}$');

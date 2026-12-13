-- Last AI auto-reply outcome per chat (same reason codes as
-- ai_configs.last_autoreply_status, which stays as the account-wide latest).
ALTER TABLE conversations
  ADD COLUMN IF NOT EXISTS last_autoreply_status TEXT,
  ADD COLUMN IF NOT EXISTS last_autoreply_error TEXT,
  ADD COLUMN IF NOT EXISTS last_autoreply_at TIMESTAMPTZ;

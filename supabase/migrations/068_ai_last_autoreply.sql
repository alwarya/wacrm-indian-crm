-- Last outcome of the AI auto-reply for an account, shown in Settings > AI.
-- One short reason code per eligibility gate (disabled, automation_active,
-- agent_assigned, handed_off, cap_reached, no_context, rate_limited,
-- provider_error, empty_response, newer_inbound, claim_failed, sent).
-- last_autoreply_error holds a provider message only, never a key.
ALTER TABLE ai_configs
  ADD COLUMN IF NOT EXISTS last_autoreply_status TEXT,
  ADD COLUMN IF NOT EXISTS last_autoreply_error TEXT,
  ADD COLUMN IF NOT EXISTS last_autoreply_at TIMESTAMPTZ;

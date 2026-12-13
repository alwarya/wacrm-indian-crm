-- AI handoff no longer pauses the bot for good. Instead the customer gets a
-- short holding reply (at most once per 30 minutes per chat) and the chat is
-- flagged for a human.
--   ai_configs.handoff_message            editable holding reply; NULL = default
--   conversations.ai_handoff_notified_at  when the last holding reply was sent
ALTER TABLE ai_configs ADD COLUMN IF NOT EXISTS handoff_message TEXT;
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS ai_handoff_notified_at TIMESTAMPTZ;

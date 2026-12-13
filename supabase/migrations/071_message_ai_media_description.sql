-- What a vision model saw in an inbound image, so the (text-only) AI
-- auto-reply can answer it. Written by the webhook when AI auto-reply is
-- on; null otherwise. Kept apart from content_text, which holds the
-- customer's own caption.
ALTER TABLE messages
  ADD COLUMN IF NOT EXISTS ai_media_description TEXT;

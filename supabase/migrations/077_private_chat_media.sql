-- ============================================================
-- 077: make the chat-media bucket private
-- ============================================================
-- Until now chat-media was a public bucket (migrations 023 and 039): anyone
-- with an object URL could download the file, with no session. Chat
-- attachments, mirrored inbound media and invoice PDFs all live here.
--
-- The app no longer needs public reads:
--   * the browser loads media through /api/media/chat-media/<path>, which
--     checks the session and redirects to a short-lived signed URL;
--   * the server signs a URL just before Meta fetches it (media sends,
--     media template headers, the template sample upload) and only for
--     the sending account's own folder;
--   * the public API returns signed URLs.
--
-- Stored URLs (messages.media_url, message_templates.header_media_url,
-- invoices) keep their `/object/public/chat-media/<path>` form and are
-- used as references to the object path, so no row and no object moves.
--
-- Reads by members are already covered by the account-scoped SELECT
-- policy "Members can read chat media" (migrations 043 and 055); signed
-- URLs don't go through RLS. Apply this AFTER the code above is live,
-- or links in the inbox stop loading until it is.
-- ============================================================

UPDATE storage.buckets
SET public = FALSE
WHERE id = 'chat-media';

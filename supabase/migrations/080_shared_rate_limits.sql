-- ============================================================
-- 080: rate-limit counters shared by every server instance
-- ============================================================
-- src/lib/rate-limit.ts used to count in a per-instance Map, so limits
-- reset on every cold start and weren't shared between Vercel
-- instances. Counts now live here. Keys are SHA-256 hashes made by the
-- app (no raw IPs or user ids are stored).
--
-- Only the service role touches this: RLS is on with no policies, and
-- the API roles have no grants on the table or the function.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.rate_limits (
  key      TEXT PRIMARY KEY,
  count    INTEGER NOT NULL,
  reset_at TIMESTAMPTZ NOT NULL
);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.rate_limits FROM PUBLIC, anon, authenticated;

-- Atomically count one hit in a fixed window and report whether it is
-- within the limit. A window that has ended starts over at 1.
CREATE OR REPLACE FUNCTION public.rate_limit_hit(
  p_key TEXT,
  p_limit INTEGER,
  p_window_ms INTEGER
)
RETURNS TABLE (allowed BOOLEAN, remaining INTEGER, reset_at TIMESTAMPTZ)
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
DECLARE
  v_count INTEGER;
  v_reset TIMESTAMPTZ;
  v_window INTERVAL := make_interval(secs => p_window_ms / 1000.0);
BEGIN
  INSERT INTO public.rate_limits AS r (key, count, reset_at)
  VALUES (p_key, 1, now() + v_window)
  ON CONFLICT (key) DO UPDATE SET
    count    = CASE WHEN r.reset_at <= now() THEN 1 ELSE r.count + 1 END,
    reset_at = CASE WHEN r.reset_at <= now() THEN now() + v_window ELSE r.reset_at END
  RETURNING r.count, r.reset_at INTO v_count, v_reset;

  -- Occasional cleanup of long-expired windows; no cron needed.
  IF random() < 0.01 THEN
    DELETE FROM public.rate_limits WHERE rate_limits.reset_at < now() - INTERVAL '1 hour';
  END IF;

  RETURN QUERY SELECT v_count <= p_limit, GREATEST(p_limit - v_count, 0), v_reset;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.rate_limit_hit(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rate_limit_hit(TEXT, INTEGER, INTEGER) TO service_role;

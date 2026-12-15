-- ============================================================
-- 082: phone-number leads from the home page
-- ============================================================
-- The "enter your WhatsApp number" box on folloup.in posts to
-- /api/leads, which stores the number here with the service role.
-- One row per number: a repeat submit bumps submit_count and
-- last_submitted_at instead of adding a row.
--
-- Only the service role touches this: RLS is on with no policies, and
-- the API roles have no grants. Read leads in the Supabase table editor.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.marketing_leads (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone              TEXT NOT NULL UNIQUE CHECK (phone ~ '^\+91[6-9][0-9]{9}$'),
  locale             TEXT,
  source             TEXT NOT NULL DEFAULT 'home',
  consent_text       TEXT NOT NULL,
  submit_count       INTEGER NOT NULL DEFAULT 1,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_submitted_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS marketing_leads_created_at_idx
  ON public.marketing_leads (created_at DESC);

ALTER TABLE public.marketing_leads ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.marketing_leads FROM PUBLIC, anon, authenticated;

-- Insert a lead, or count a repeat submit of the same number.
CREATE OR REPLACE FUNCTION public.record_marketing_lead(
  p_phone TEXT,
  p_locale TEXT,
  p_source TEXT,
  p_consent_text TEXT
)
RETURNS VOID
LANGUAGE sql
SET search_path = public, pg_temp
AS $$
  INSERT INTO public.marketing_leads AS l (phone, locale, source, consent_text)
  VALUES (p_phone, left(p_locale, 8), left(p_source, 32), left(p_consent_text, 600))
  ON CONFLICT (phone) DO UPDATE SET
    submit_count = l.submit_count + 1,
    last_submitted_at = now(),
    locale = EXCLUDED.locale,
    consent_text = EXCLUDED.consent_text;
$$;

REVOKE ALL ON FUNCTION public.record_marketing_lead(TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;

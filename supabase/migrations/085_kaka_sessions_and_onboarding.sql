-- ============================================================
-- 085: Kakaji demo conversations + new-user onboarding progress
-- ============================================================
-- 1. kaka_sessions: the saved state of Kakaji's click-first WhatsApp
--    journey on FolloUp's own number (src/lib/kaka). One row per
--    account + contact. Written only by the webhook with the service
--    role. Account members can read their own rows (to see leads and,
--    in mock mode, what Kakaji would have sent).
-- 2. account_onboarding: the new-user setup journey (/onboarding).
--    One row per account, saved after every step so the owner can stop
--    and continue later. Admins and owners read and write their own row.
--
-- Safe to run twice. Nothing here changes existing tables or data.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.kaka_sessions (
  account_id   UUID NOT NULL REFERENCES public.accounts(id) ON DELETE CASCADE,
  contact_id   UUID NOT NULL REFERENCES public.contacts(id) ON DELETE CASCADE,
  state        JSONB NOT NULL DEFAULT '{}'::jsonb,
  mode         TEXT NOT NULL DEFAULT 'bot' CHECK (mode IN ('bot', 'human', 'stopped')),
  language     TEXT CHECK (language IS NULL OR language IN ('en', 'hi', 'hl', 'mr')),
  step         TEXT,
  lead         JSONB,
  lead_at      TIMESTAMPTZ,
  -- Mock mode only: the replies Kakaji would have sent (last 40).
  mock_outbox  JSONB,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, contact_id)
);

CREATE INDEX IF NOT EXISTS kaka_sessions_lead_at_idx
  ON public.kaka_sessions (account_id, lead_at DESC) WHERE lead_at IS NOT NULL;

ALTER TABLE public.kaka_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.kaka_sessions FROM PUBLIC, anon;
GRANT SELECT ON public.kaka_sessions TO authenticated;
DROP POLICY IF EXISTS kaka_sessions_select ON public.kaka_sessions;
CREATE POLICY kaka_sessions_select ON public.kaka_sessions FOR SELECT
  USING (is_account_member(account_id));

CREATE TABLE IF NOT EXISTS public.account_onboarding (
  account_id    UUID PRIMARY KEY REFERENCES public.accounts(id) ON DELETE CASCADE,
  -- Answers so far, keyed by step (see src/lib/onboarding/steps.ts).
  data          JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- Steps finished or skipped, in order.
  done_steps    TEXT[] NOT NULL DEFAULT '{}',
  skipped_steps TEXT[] NOT NULL DEFAULT '{}',
  completed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.account_onboarding ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.account_onboarding FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE ON public.account_onboarding TO authenticated;
DROP POLICY IF EXISTS account_onboarding_select ON public.account_onboarding;
DROP POLICY IF EXISTS account_onboarding_insert ON public.account_onboarding;
DROP POLICY IF EXISTS account_onboarding_update ON public.account_onboarding;
CREATE POLICY account_onboarding_select ON public.account_onboarding FOR SELECT
  USING (is_account_member(account_id));
CREATE POLICY account_onboarding_insert ON public.account_onboarding FOR INSERT
  WITH CHECK (is_account_member(account_id, 'admin'));
CREATE POLICY account_onboarding_update ON public.account_onboarding FOR UPDATE
  USING (is_account_member(account_id, 'admin'))
  WITH CHECK (is_account_member(account_id, 'admin'));

DROP TRIGGER IF EXISTS set_updated_at ON public.account_onboarding;
CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.account_onboarding
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

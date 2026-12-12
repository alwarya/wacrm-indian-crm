-- ============================================================
-- 064_default_brand_green.sql — New accounts start on Mint green
--
-- The WACRM design standard uses deep mint green (#0A5C42). Only the
-- column DEFAULT changes: accounts that already chose a brand colour
-- (including the old violet default) keep it. Owners can change it in
-- Settings > Your shop.
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

ALTER TABLE accounts
  ALTER COLUMN primary_color SET DEFAULT '#0a5c42';

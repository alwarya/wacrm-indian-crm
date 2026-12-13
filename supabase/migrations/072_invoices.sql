-- ============================================================
-- 072_invoices.sql — GST invoices sent in the WhatsApp chat
--
-- A business fills in its invoice details (legal name, address,
-- GSTIN, state) and a product list (SKU, HSN/SAC, price, GST rate).
-- From the inbox, an agent builds an invoice for the customer; the app
-- renders a PDF and sends it in the chat as a WhatsApp document.
--
--   - accounts: seller details printed on every invoice.
--   - contacts.gstin: the buyer's GSTIN, for B2B tax invoices.
--   - products: the catalogue invoices are built from.
--   - invoices: one row per issued document. Seller, buyer and line
--     items are SNAPSHOTS (jsonb) so editing a product or contact later
--     never rewrites an issued invoice.
--   - invoice_counters + next_invoice_number(): gap-free, per-financial-
--     year serial numbers (GST rule 46: consecutive, unique per FY,
--     at most 16 characters of letters, digits, "-" and "/").
--
-- Idempotent migration — safe to run multiple times.
-- ============================================================

-- ---------- Seller details on the account -----------------------------
ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS invoice_legal_name TEXT,
  ADD COLUMN IF NOT EXISTS invoice_address TEXT,
  ADD COLUMN IF NOT EXISTS invoice_state_code TEXT,
  ADD COLUMN IF NOT EXISTS gstin TEXT,
  ADD COLUMN IF NOT EXISTS invoice_phone TEXT,
  ADD COLUMN IF NOT EXISTS invoice_email TEXT,
  ADD COLUMN IF NOT EXISTS invoice_prefix TEXT NOT NULL DEFAULT 'INV',
  ADD COLUMN IF NOT EXISTS invoice_terms TEXT,
  ADD COLUMN IF NOT EXISTS invoice_bank_details TEXT;

ALTER TABLE accounts DROP CONSTRAINT IF EXISTS accounts_invoice_state_code_format;
ALTER TABLE accounts ADD CONSTRAINT accounts_invoice_state_code_format
  CHECK (invoice_state_code IS NULL OR invoice_state_code ~ '^[0-9]{2}$');
ALTER TABLE accounts DROP CONSTRAINT IF EXISTS accounts_gstin_format;
ALTER TABLE accounts ADD CONSTRAINT accounts_gstin_format
  CHECK (gstin IS NULL OR gstin ~ '^[0-9]{2}[A-Z0-9]{13}$');
-- Prefix + "/YY-YY/NNNN" must fit GST's 16-character limit.
ALTER TABLE accounts DROP CONSTRAINT IF EXISTS accounts_invoice_prefix_format;
ALTER TABLE accounts ADD CONSTRAINT accounts_invoice_prefix_format
  CHECK (invoice_prefix ~ '^[A-Z0-9]{1,5}$');

-- ---------- Buyer GSTIN on the contact ---------------------------------
ALTER TABLE contacts ADD COLUMN IF NOT EXISTS gstin TEXT;
ALTER TABLE contacts DROP CONSTRAINT IF EXISTS contacts_gstin_format;
ALTER TABLE contacts ADD CONSTRAINT contacts_gstin_format
  CHECK (gstin IS NULL OR gstin ~ '^[0-9]{2}[A-Z0-9]{13}$');

-- ---------- Products ----------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200),
  sku TEXT CHECK (sku IS NULL OR char_length(sku) BETWEEN 1 AND 40),
  hsn_sac TEXT CHECK (hsn_sac IS NULL OR hsn_sac ~ '^[0-9]{4,8}$'),
  unit TEXT NOT NULL DEFAULT 'pcs' CHECK (char_length(unit) BETWEEN 1 AND 12),
  unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (gst_rate >= 0 AND gst_rate <= 40),
  -- True when unit_price already includes GST (typical for retail/MRP).
  price_includes_gst BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_products_account_sku
  ON products(account_id, sku) WHERE sku IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_products_account_active
  ON products(account_id, is_active, name);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS products_select ON products;
DROP POLICY IF EXISTS products_insert ON products;
DROP POLICY IF EXISTS products_update ON products;
DROP POLICY IF EXISTS products_delete ON products;
CREATE POLICY products_select ON products FOR SELECT
  USING (is_account_member(account_id));
CREATE POLICY products_insert ON products FOR INSERT
  WITH CHECK (is_account_member(account_id, 'admin'));
CREATE POLICY products_update ON products FOR UPDATE
  USING (is_account_member(account_id, 'admin'));
CREATE POLICY products_delete ON products FOR DELETE
  USING (is_account_member(account_id, 'admin'));

-- ---------- Invoices ----------------------------------------------------
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
  -- proforma: a quotation / "sample invoice" (separate number series).
  -- tax_invoice: GST tax invoice (seller must have a GSTIN).
  -- invoice: plain invoice for a seller without a GSTIN (no GST charged).
  kind TEXT NOT NULL CHECK (kind IN ('proforma', 'tax_invoice', 'invoice')),
  invoice_number TEXT NOT NULL CHECK (invoice_number ~ '^[A-Za-z0-9/-]{1,16}$'),
  financial_year TEXT NOT NULL CHECK (financial_year ~ '^[0-9]{4}-[0-9]{2}$'),
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  seller JSONB NOT NULL,
  buyer JSONB NOT NULL,
  items JSONB NOT NULL,
  place_of_supply_state_code TEXT,
  taxable_total NUMERIC(14,2) NOT NULL,
  cgst_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  sgst_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  igst_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  round_off NUMERIC(6,2) NOT NULL DEFAULT 0,
  grand_total NUMERIC(14,2) NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'issued' CHECK (status IN ('issued', 'sent', 'cancelled')),
  pdf_path TEXT,
  message_id UUID REFERENCES messages(id) ON DELETE SET NULL,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (account_id, invoice_number)
);

CREATE INDEX IF NOT EXISTS idx_invoices_account_created
  ON invoices(account_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_invoices_contact
  ON invoices(contact_id) WHERE contact_id IS NOT NULL;

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS invoices_select ON invoices;
DROP POLICY IF EXISTS invoices_insert ON invoices;
DROP POLICY IF EXISTS invoices_update ON invoices;
DROP POLICY IF EXISTS invoices_delete ON invoices;
-- Any member can raise an invoice from the inbox; only admins delete.
CREATE POLICY invoices_select ON invoices FOR SELECT
  USING (is_account_member(account_id));
CREATE POLICY invoices_insert ON invoices FOR INSERT
  WITH CHECK (is_account_member(account_id));
CREATE POLICY invoices_update ON invoices FOR UPDATE
  USING (is_account_member(account_id));
CREATE POLICY invoices_delete ON invoices FOR DELETE
  USING (is_account_member(account_id, 'admin'));

-- ---------- Gap-free numbering -----------------------------------------
CREATE TABLE IF NOT EXISTS invoice_counters (
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  series TEXT NOT NULL CHECK (series IN ('invoice', 'proforma')),
  financial_year TEXT NOT NULL CHECK (financial_year ~ '^[0-9]{4}-[0-9]{2}$'),
  last_number INTEGER NOT NULL DEFAULT 0 CHECK (last_number >= 0),
  PRIMARY KEY (account_id, series, financial_year)
);

-- Only reachable through next_invoice_number(); no direct access.
ALTER TABLE invoice_counters ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.next_invoice_number(
  p_account_id UUID,
  p_series TEXT,
  p_financial_year TEXT
) RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_next INTEGER;
BEGIN
  -- A signed-in user may number invoices only for an account they belong
  -- to; the service role may for any account. Anyone else (anon) is
  -- refused here as well as by the grants below, so a stray grant can
  -- never let an outsider burn numbers and leave gaps in the series.
  IF auth.uid() IS NULL THEN
    IF coalesce(auth.role(), '') <> 'service_role' THEN
      RAISE EXCEPTION 'Not allowed' USING ERRCODE = '42501';
    END IF;
  ELSIF NOT is_account_member(p_account_id) THEN
    RAISE EXCEPTION 'Not a member of this account' USING ERRCODE = '42501';
  END IF;

  INSERT INTO invoice_counters (account_id, series, financial_year, last_number)
  VALUES (p_account_id, p_series, p_financial_year, 1)
  ON CONFLICT (account_id, series, financial_year)
  DO UPDATE SET last_number = invoice_counters.last_number + 1
  RETURNING last_number INTO v_next;

  RETURN v_next;
END;
$$;

ALTER FUNCTION public.next_invoice_number(UUID, TEXT, TEXT) OWNER TO postgres;
-- Supabase's default privileges grant EXECUTE on new public functions to
-- anon explicitly, so revoking from PUBLIC alone is not enough.
REVOKE ALL ON FUNCTION public.next_invoice_number(UUID, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.next_invoice_number(UUID, TEXT, TEXT) TO authenticated, service_role;

-- ---------- Keep redeem_invitation aligned ------------------------------
-- (a guard test requires every account_id table to be checked here)
CREATE OR REPLACE FUNCTION public.redeem_invitation(
  p_token_hash TEXT
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_caller_id UUID := auth.uid();
  v_inv account_invitations%ROWTYPE;
  v_old_account_id UUID;
  v_old_account_owner UUID;
  v_has_other_members BOOLEAN;
  v_has_data BOOLEAN;
BEGIN
  IF v_caller_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_inv
  FROM account_invitations
  WHERE token_hash = p_token_hash
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invitation not found' USING ERRCODE = '22023';
  END IF;
  IF v_inv.accepted_at IS NOT NULL THEN
    RAISE EXCEPTION 'Invitation has already been redeemed'
      USING ERRCODE = '22023';
  END IF;
  IF v_inv.expires_at <= NOW() THEN
    RAISE EXCEPTION 'Invitation has expired' USING ERRCODE = '22023';
  END IF;

  SELECT p.account_id, a.owner_user_id
  INTO v_old_account_id, v_old_account_owner
  FROM profiles p
  JOIN accounts a ON a.id = p.account_id
  WHERE p.user_id = v_caller_id
  FOR UPDATE OF p, a;

  IF v_old_account_id IS NULL THEN
    RAISE EXCEPTION 'Caller has no profile' USING ERRCODE = '42501';
  END IF;

  IF v_old_account_id = v_inv.account_id THEN
    RAISE EXCEPTION 'You are already a member of this account'
      USING ERRCODE = '23505';
  END IF;

  IF v_old_account_owner <> v_caller_id THEN
    RAISE EXCEPTION 'You are already in a shared account; sign up with a different email to join this one'
      USING ERRCODE = '23505';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE account_id = v_old_account_id
      AND user_id <> v_caller_id
  ) INTO v_has_other_members;

  IF v_has_other_members THEN
    RAISE EXCEPTION 'Your account has other members; remove them or transfer ownership before joining another account'
      USING ERRCODE = '23505';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM contacts WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM conversations WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM broadcasts WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automations WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automation_logs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM automation_pending_executions WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM flows WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM flow_runs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM pipelines WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM deals WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM message_templates WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM tags WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM custom_fields WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM contact_notes WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM whatsapp_config WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM api_keys WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM webhook_endpoints WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM quick_replies WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM notifications WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_configs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_knowledge_documents WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_knowledge_chunks WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM ai_usage_log WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM follow_up_tasks WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM activity_logs WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM lead_sources WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM products WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM invoices WHERE account_id = v_old_account_id
    UNION ALL SELECT 1 FROM invoice_counters WHERE account_id = v_old_account_id
    LIMIT 1
  ) INTO v_has_data;

  IF v_has_data THEN
    RAISE EXCEPTION 'Your account already contains data; sign up with a different email to join this one'
      USING ERRCODE = '23505';
  END IF;

  UPDATE profiles
  SET account_id = v_inv.account_id,
      account_role = v_inv.role
  WHERE user_id = v_caller_id;

  UPDATE account_invitations
  SET accepted_at = NOW(),
      accepted_by_user_id = v_caller_id
  WHERE id = v_inv.id;

  DELETE FROM accounts WHERE id = v_old_account_id;

  RETURN v_inv.account_id;
END;
$$;

ALTER FUNCTION public.redeem_invitation(TEXT) OWNER TO postgres;
REVOKE ALL ON FUNCTION public.redeem_invitation(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.redeem_invitation(TEXT) TO authenticated;

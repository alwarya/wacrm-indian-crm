-- Delivery / billing address for a contact, shown in the inbox contact panel.
ALTER TABLE contacts ADD COLUMN IF NOT EXISTS address TEXT;

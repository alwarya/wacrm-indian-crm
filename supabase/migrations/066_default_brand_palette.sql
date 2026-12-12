-- Default brand colour matches the app palette (#0b5d4f). Existing accounts keep theirs.
ALTER TABLE accounts ALTER COLUMN primary_color SET DEFAULT '#0b5d4f';

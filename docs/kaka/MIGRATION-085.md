# Migration 085: what it does and how to apply it

File: `supabase/migrations/085_kaka_sessions_and_onboarding.sql`.
Apply it **before** PR #84 is merged. Do not merge first: new sign-ups land on
`/onboarding`, which cannot save until this table exists.

## What it changes

Adds two new tables. It does not change, rename or delete anything that exists.

| Table | What it holds | Who can read / write |
| --- | --- | --- |
| `kaka_sessions` | Kaka's conversation state per WhatsApp contact on FolloUp's own number, leads, and (mock mode) the replies Kaka would have sent. | Written only by the server (service role). Members of the account can read their rows. |
| `account_onboarding` | Each account's setup answers and which steps are done or skipped. | Account members read; owner and admins write. |

Also: one index on `kaka_sessions`, row-level security on both tables, and an
`updated_at` trigger on `account_onboarding`.

It relies on things that already exist: `accounts`, `contacts`,
`is_account_member()` (migration 017) and `update_updated_at_column()` (001).

## Is it safe on live data?

Yes.
- Only `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, policies and a
  trigger on the new tables. No existing row is touched.
- Safe to run twice (checked: run twice in a row on Postgres 16, and the GitHub
  "Apply to a clean database" check replays every migration and passed).
- The foreign keys to `accounts` and `contacts` take a short lock on those two
  tables while the new tables are created. With today's data that is well under a
  second.
- Deleting an account or contact deletes its rows here too (cascade), like other
  account data.

## Steps for you in Supabase

1. **Check earlier migrations are in.** In Supabase → SQL Editor, run:

   ```sql
   select
     to_regclass('public.payment_requests')  as m084_payment_requests,
     to_regprocedure('public.is_account_member(uuid, account_role_enum)') as m017_helper,
     to_regclass('public.kaka_sessions')     as m085_already;
   ```

   The first two should show a name. If `m084_payment_requests` is empty,
   apply `084_sales_followthrough.sql` first. If `m085_already` shows a name,
   085 is already in and you can stop.
2. **Note the time** (Supabase keeps daily backups; Settings → Database → Backups
   shows the latest).
3. **Apply 085.** Open `085_kaka_sessions_and_onboarding.sql` from the PR, paste
   the whole file into the SQL Editor and click Run. It should finish with no error.
4. **Check it worked:**

   ```sql
   select to_regclass('public.kaka_sessions'), to_regclass('public.account_onboarding');
   select tablename, policyname from pg_policies
   where tablename in ('kaka_sessions', 'account_onboarding') order by 1, 2;
   ```

   Both tables should show, with 1 policy on `kaka_sessions` and 3 on
   `account_onboarding`.
5. Tell me, and merge only when you say so.

## Rollback

Only if you need to undo it. This deletes everything saved in the two tables
(Kaka conversation state and onboarding progress); nothing else is affected.

```sql
drop table if exists public.account_onboarding;
drop table if exists public.kaka_sessions;
```

If the code from PR #84 is already live when you roll back, set `KAKA_MODE=off`
first (or remove it) so Kaka stops; onboarding will show its "Could not save"
message until the table is back.

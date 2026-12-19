# Migration 086: no per-chat charge, no referral credit

`supabase/migrations/086_no_per_chat_charge_no_referral_credit.sql`

## What it changes

Two functions, nothing else. No table, column or row changes, nothing is dropped.

- `charge_conversations()` writes nothing for an account on a paid plan that has not
  expired (`plan_id` in `pro`, `enterprise` and `plan_expires_at > now()`). Free and
  trial accounts are counted as before: their 100 welcome credits are the trial's
  100 customer chats.
- `referral_cashback_percent()` returns 0, so a referred shop's first payment no
  longer gives the referrer 20% as credit. Credits already granted stay.

The app already behaves this way without it (paid plans are never blocked or
charged by the app). The migration stops the database from writing per-chat debits
and referral credits that nothing uses any more.

## Safe on live data

Yes. `CREATE OR REPLACE FUNCTION` only. It runs in a fraction of a second and can be
run twice. Tested on Postgres 16: paid account charged 0, trial account charged as
before, expired paid account charged as a trial, referral percent 0.

## Order

Apply 085 first (see MIGRATION-085.md), then 086, both before merging PR #84.

1. Supabase dashboard → SQL Editor → New query.
2. Paste the whole file, Run.
3. Check: `select referral_cashback_percent();` returns `0`.

## Rollback

Re-run `charge_conversations` from `076_credit_metering_trial.sql` and
`referral_cashback_percent` from `081_referral_cashback_on_first_payment.sql`.

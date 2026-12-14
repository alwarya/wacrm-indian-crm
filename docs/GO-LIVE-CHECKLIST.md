# FolloUp — Real WhatsApp Go-Live Checklist

Official **WhatsApp Business Cloud API (Meta)** only. Work top to bottom; every step has a
check so you know it worked before moving on. Variable **names** only appear here — put the
values in `.env.local` (local) and Vercel → Settings → Environment Variables (production),
never in chat, commits or screenshots.

Status of this guide: written from the code, **not yet run against a real Meta account**.
Treat step 7 (smoke tests) as the real proof.

---

## 0. Decide the layout (2 min)

| Option | When | Note |
|---|---|---|
| **A. Same Vercel project** | Quickest | Demo is a per-browser cookie (`folloup_demo_mode`), so once Supabase is configured the login page still offers "Try Demo Mode" and visitors who click it stay in the sandbox. Real users sign up normally. |
| **B. Second Vercel project (recommended for paying customers)** | You want the sales demo link to never depend on live config | Same repo, different env vars. Keep `wacrm-indian-crm.vercel.app` as the demo. |

Either way set `DEMO_MODE=false` and `NEXT_PUBLIC_DEMO_MODE=false` on the live project
(setting either to `true` forces demo for everyone).

## 1. Accounts you need

- [ ] **Meta Business portfolio** (business.facebook.com) and a **Meta developer account**.
- [ ] A **phone number for WhatsApp Business API** that is *not* active on a personal
      WhatsApp. If it is, delete that WhatsApp account first or use a fresh SIM. It must
      be able to receive an SMS/voice OTP.
- [ ] **Supabase** project (Mumbai region is closest for Indian users).
- [ ] **Vercel** project connected to this repo.
- [ ] Optional: **Business verification** in Meta Business Settings. Not required to start,
      but it raises messaging limits — start it early, it takes days.

## 2. Database (Supabase)

- [ ] Create the project; note the project URL, anon key and service-role key.
- [ ] Apply **all migrations in order, `001` → `066`** (64 files in `supabase/migrations/`; numbers 050 and 056 don't exist upstream — that is expected):
      Supabase CLI `supabase link` then `supabase db push`, or paste each into the SQL editor.
      They are idempotent. `062_account_upi_id.sql` adds the UPI ID column; `063_lead_sources.sql` adds lead-source tracking. `064_default_brand_green.sql` makes new accounts start with the mint-green brand colour (existing accounts keep theirs). `065_referrals.sql` adds referral codes for Invite & Earn. `066_default_brand_palette.sql` moves the new-account default colour to #0b5d4f. `067_contact_address.sql` adds the contact address shown in the inbox contact panel.
- [ ] Check: Table editor shows `accounts`, `contacts`, `conversations`, `messages`,
      `whatsapp_config`, `message_templates`; `accounts` has `upi_id`.
- [ ] Authentication → URL configuration: set **Site URL** to your deployed URL and add it to
      **Redirect URLs** (otherwise sign-up / password-reset emails link to the wrong place).
- [ ] Authentication → decide on **email confirmation** (on = safer; off = faster onboarding).
- [ ] Storage: confirm the buckets created by the migrations exist (avatars, chat media).

## 3. Environment variables (names only)

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | **server only** — never expose |
| `ENCRYPTION_KEY` | yes | 64 hex chars; encrypts stored WhatsApp tokens. Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. **Back it up** — losing it makes saved tokens unreadable. |
| `META_APP_SECRET` | yes | Meta app → Settings → Basic. Without it **every** live webhook is rejected (401) and opt-outs never apply. |
| `META_APP_ID` | for templates with media headers | Meta app ID |
| `WHATSAPP_WEBHOOK_VERIFY_TOKEN` | optional | fallback; the per-business token is set in the app |
| `NEXT_PUBLIC_SITE_URL` | yes | your https URL |
| `NEXT_PUBLIC_APP_LOCALE` | optional | `en` |
| `AUTOMATION_CRON_SECRET` and/or `CRON_SECRET` | yes if you use Wait steps / flows | random hex; same value in both is fine. Routes return 503 until set. |
| `DEMO_MODE`, `NEXT_PUBLIC_DEMO_MODE` | yes | both `false` on the live project |
| `WHATSAPP_TEMPLATES_DRY_RUN` | optional | `true` simulates template submission without calling Meta (testing only; must be `false`/unset to go live) |

`NEXT_PUBLIC_*` values are baked in at build time → **redeploy after changing them**.

- [ ] All set in Vercel (Production), then **Redeploy**.
- [ ] Check: open the site → `/login` → sign up a real account → you land on an empty
      dashboard with the setup checklist (not the seeded Sharma Classes data).

## 4. Meta app + WhatsApp number

1. [ ] developers.facebook.com → **Create App** → type **Business** → add the **WhatsApp** product.
2. [ ] **Dry run with Meta's free test number first.** WhatsApp → API Setup gives a test
       number, Phone Number ID and WABA ID; add up to 5 recipient phones. Prove the whole flow
       (steps 5–7) here before touching your real number.
3. [ ] Add your real number: WhatsApp → API Setup → **Add phone number**, verify the OTP,
       complete the display-name review.
4. [ ] Business Settings → Users → **System users** → create an Admin system user → assign the
       app and your WABA → **Generate token** with `whatsapp_business_messaging` and
       `whatsapp_business_management` (choose *never expires*). Copy it once; it is only
       shown once.
5. [ ] Collect: **Phone Number ID**, **WABA ID**, **permanent token**, and make up a
       **Webhook verify token** (any long random string).
6. [ ] Set a **two-step verification PIN** (6 digits) for the number — the app asks for it
       when registering a real number (Meta test numbers don't need it).

## 5. Connect it in FolloUp

- [ ] Log in as the owner → **Settings → Business**: business name, logo, colour, display
      number, hours, **UPI ID** (payment links go to this ID — double-check it).
- [ ] **Settings → WhatsApp**: enter Phone Number ID, WABA ID, access token, webhook verify
      token (+ PIN for a real number) → **Save** → **Test API Connection**.
      Expected: green success. A red error shows Meta's reason in plain words.
- [ ] Copy the **Webhook URL** shown on that screen (`https://<your-domain>/api/webhook/whatsapp`).
- [ ] Meta → WhatsApp → **Configuration → Webhook**: paste the Callback URL and the *same*
      verify token → **Verify and save** (Meta calls your site; it must be public https).
- [ ] Subscribe webhook fields **`messages`** and **`message_template_status_update`**.
- [ ] Check: the WhatsApp health chip on the dashboard shows the number as connected, with its
      quality rating and messaging limit.

## 6. Templates (needed for anything outside 24 hours)

Free-form messages only work **within 24 hours of the customer's last message**. Everything
else — follow-ups, WON thank-you after a few days, broadcasts, missed-lead offers — needs an
**approved template**.

- [ ] Settings → Templates: create a few **Utility** (order/payment/appointment reminder) and
      **Marketing** (festive offers) templates, in `en` and/or `hi`/Hinglish. Include
      "Reply STOP to opt out" on marketing templates.
- [ ] Submit and wait for **APPROVED** (minutes to a day). Rejected ones show Meta's reason.
- [ ] Marketing/Utility messages are **billed per message by Meta** — check Meta's current
      India pricing before big broadcasts.

## 7. Smoke tests (do all, in order, with your own phones)

1. [ ] **Inbound:** from a phone, WhatsApp the business number. Message appears in `/inbox`
       within seconds; a contact + conversation are created.
2. [ ] **Reply inside 24h:** send a reply from the inbox → arrives on the phone; ticks
       go sent → delivered → read.
3. [ ] **STOP / START:** phone sends `STOP` → contact shows opted-out; broadcast excludes
       them. `START` opts back in.
4. [ ] **Window closed:** with a conversation >24h old (or a new contact who never wrote),
       try Start My Day / Missed-Lead "Sorry + Offer": expect the Hinglish
       "24 ghante ka WhatsApp window band…" message — not a Meta error. Send an approved
       **template** instead: it should deliver.
5. [ ] **UPI payment link:** send a ₹1 link to yourself, open it on a phone, and confirm it
       pays **your** UPI ID.
6. [ ] **Pipeline:** create a lead, drag to Won → confetti → thank-you (template if >24h).
7. [ ] **Broadcast:** template broadcast to 2 opted-in test contacts → Delivered/Read counts
       update.
8. [ ] **Cron:** with the secret in your shell, `curl -i -H "Authorization: Bearer $CRON_SECRET"
       https://<your-domain>/api/automations/cron` → `200` with `{"processed":…}`. Same for
       `/api/flows/cron`. No secret → `401`; secret unset on server → `503`.
9. [ ] **Webhook security:** `curl -X POST https://<your-domain>/api/webhook/whatsapp -d '{}'`
       with no signature → `401`.
10. [ ] **Lead source:** Settings → Lead sources → add "Shop Poster", copy its link, open it on a phone and send the pre-filled message. The new contact should show "Shop Poster" in Contacts and the inbox sidebar. (Needs migration 063.)
11. [ ] **Referral:** Settings → Invite & Earn → copy your link, open `/signup?ref=<code>` in a private window, create an account. The new business should appear under Referrals on the first account. (Needs migration 065. Rewards are not calculated yet.)
11. [ ] **Isolation:** sign up a second business; confirm it cannot see the first one's contacts.

If a step fails, Vercel → Project → Logs (filter `/api/webhook` or `/api/whatsapp`) and
`docs/whatsapp-connection-troubleshooting.md` cover most causes.

## 8. Before real customers

- [ ] Only message people who **opted in** (record how: form, enquiry, in-store consent).
      Don't import bought lists — it gets numbers blocked and quality rating drops.
- [ ] Add a **privacy policy** and terms page; tell customers messages are stored.
- [ ] Rotate any secret that was ever pasted into a chat/ticket. Keep `SUPABASE_SERVICE_ROLE_KEY`,
      `ENCRYPTION_KEY`, `META_APP_SECRET` out of the repo and screenshots.
- [ ] Enable Supabase **daily backups** (paid plan) or schedule exports; use Settings → Business
      → CSV export as a stopgap.
- [ ] Watch **quality rating** and **messaging limit** (WhatsApp health chip on the dashboard).
      Start with small, relevant sends.
- [ ] Onboard each new business via sign-up → their own WABA/number (see README → "Adding a New
      Business").

## 9. Known gaps — be upfront with customers

| Gap | Impact | Workaround / next step |
|---|---|---|
| Automations / flows / AI replies send through a separate path with **no 24h-window check** | After 24h they fail at Meta (error 131047) | Use template steps in automations |
| No one-click "send template instead" from Start My Day / WON / Missed Leads | User must open Inbox → Templates | Build a template-fallback button |
| Free Vercel Hobby plan → crons **daily only** | Wait/Delay steps can fire up to a day late | Vercel Pro (`*/5 * * * *`) or external pinger with `x-cron-secret` |
| Opt-out words include **"cancel"** | "cancel my order" opts the customer out | Remove `cancel` from the pattern in `src/lib/whatsapp/opt-status.ts` |
| Payment link is a plain `upi://` text link; QR is an icon | May not be tappable in WhatsApp | Real QR image / https payment page; payment confirmation is manual |
| Demo data lives in `/tmp` per Vercel instance | Sales demo may reset or differ between requests | Move demo store to shared storage |
| AI auto-reply needs each business's own provider key | Not on by default | Add key in Settings → AI |
| 3 React lint errors (setState in effects) | Extra re-renders, no crashes | Clean up later |

## 10. Rollback

- Vercel → Deployments → previous deployment → **Promote to Production**.
- To stop all sending instantly: revoke the system-user token in Meta Business Settings
  (the app also has a `DELETE /api/whatsapp/config` endpoint that removes the saved config).
- Database migrations are additive and idempotent; none drop data.

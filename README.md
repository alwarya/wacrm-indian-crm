# WA CRM - Indian CRM for WhatsApp
- **Live Demo:** https://wacrm-indian-crm.vercel.app
- **Batch A (Module 3: WON Confetti, Streaks & Staff Leaderboard + Module 4: Inbox AI Takeover UX):** DONE
- **Batch B (Module 5: Broadcast Receipts, Catalogue, UPI Payment Link, Appointment, Missed Leads + Module 6: Festive Templates + 10-Minute Hinglish Demo Script):** DONE
- **Typecheck & Tests:** 0 errors, 1734 tests passed
- **Continuation Context:** See `CONTEXT.md` and `docs/10-MIN-HINGLISH-DEMO-SCRIPT.md`

---

# FolloUp — WhatsApp Business CRM for Indian SMBs

A complete, production-ready WhatsApp CRM built on Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and Supabase — designed for Indian businesses (coaching centers, home bakers, boutiques, clinics) with INR (`₹`), `+91` mobile validation, `Asia/Kolkata` (IST) defaults, team inbox sharing, Kanban sales pipelines, WhatsApp-compliant template broadcasts, and visual no-code automations.

> **Official WhatsApp Cloud API Only:** This codebase uses **only** the official Meta WhatsApp Business Cloud API (`graph.facebook.com`). It never uses `whatsapp-web.js`, Baileys, QR-code scraping, or unofficial personal-number automation.

---

## Core Modules

1. **Auth, Roles & Whitelabel Branding**
   - Owner, Admin, and Agent roles sharing a single business WhatsApp number.
   - Whitelabel Business Profile (`/settings?tab=business`): upload logo, brand primary color, display WhatsApp number, IST business hours, INR currency, and 1-click CSV data export (contacts + conversations).
2. **Shared Team Inbox (`/inbox`)**
   - Filters (`All`, `Unread`, `Assigned to me`, `Unassigned`, `Archived`), quick search, tags, read/delivered ticks, emojis, `/` quick replies, 1-click Resolve/Reopen, internal team-only amber notes, custom fields, and conversation history sidebar.
   - Real-time updates via Supabase Realtime (or built-in Server-Sent Events in Demo Mode).
3. **Contacts CRM (`/contacts`)**
   - `+91` Indian & E.164 international phone validation, deduplication by normalized phone, CSV import/export, `City`, `Language` (`English / Hindi / Hinglish`), `Source` (`whatsapp / manual / import`), `Lifecycle Stage`, bulk tag, bulk agent assign, and opt-in status.
4. **Sales Pipeline Kanban (`/pipelines`)**
   - Customizable stages: `New Lead -> Contacted -> Interested -> Follow-up -> Paid / Won -> Lost`.
   - Drag-and-drop cards with INR value, last message preview, assigned agent, expected close date, follow-up reminder badge, and slide-over Contact + Chat + Activity Timeline drawer.
5. **WhatsApp-Compliant Broadcasts & Templates (`/broadcasts`, `/settings?tab=templates`)**
   - Select audience by All Opted-In Contacts, Tags, **Pipeline Stage**, Custom Field, or CSV.
   - Enforces `opted_in` check automatically; inbound `STOP`/`UNSUBSCRIBE` replies opt users out and `START` opts them back in.
   - Supports positional (`{{1}}`, `{{2}}`) and named (`{{name}}`, `{{course}}`) template variables with live preview.
   - Rate-limited batched sending (`10` recipients/batch with `1s` intervals) and Delivery / Read / Failed funnel stats.
6. **No-Code Visual Automations (`/automations`)**
   - Visual `WHEN [trigger] -> IF [condition] -> THEN [action]` builder with ON/OFF toggle and interactive **Test Rule** runner.
   - 5 ready-made SMB templates: Welcome Message, After-Hours Reply (`Asia/Kolkata`), Fees / Price List Auto-Reply, Missed Lead Follow-up (24h), and Home Baker Order Confirmation.
7. **Dashboard & Reporting (`/dashboard`)**
   - Top KPIs: Conversations Today, Unread Chats, New Leads (7d), Broadcasts Sent, Avg Response Time.
   - Charts & tables: Messages per day (`recharts`), Leads by pipeline stage, Team agent performance, and cross-module Activity Log.

---

## 5-Minute Quick Start (Demo Mode — No API Keys Needed)

Run immediately with zero Supabase or Meta credentials. The app starts in **Demo Mode** (banner: `"Demo Mode - Connect WhatsApp Cloud API to go live"`) with realistic seeded Indian SMB data (**Sharma Classes Nagpur** & **Priya's Cakes**):

```bash
# Requires Node.js >= 22.12.0
npm install
npm run dev
```

1. Open <http://localhost:3000>.
2. On `/login`, click **Launch Demo Mode** (or navigate straight to `/dashboard`).
3. Use the role switcher pill in the top Demo banner (`Owner`, `Admin`, `Agent`) or click **Reset Demo** at any time to restore seeded state (`/tmp/folloup-demo-db-v1.json`).
4. Simulate inbound WhatsApp leads right from `/inbox` (**Simulate Reply**) or via `POST /api/webhook/whatsapp`:

```bash
curl -X POST http://localhost:3000/api/webhook/whatsapp \
  -H "Content-Type: application/json" \
  -d '{
    "from": "+919871122334",
    "name": "Rohan Deshmukh",
    "text": "Hi, fees and batch timings?"
  }'
```

---

## Running with Live Supabase (Local or Production)

1. Create a Supabase project (Postgres + Auth + Storage).
2. Copy the environment template and fill in your credentials:

```bash
cp .env.example .env.local
```

Generate a 64-character AES-256 `ENCRYPTION_KEY`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

3. Run all SQL migrations in order from `supabase/migrations/001_*.sql` through `supabase/migrations/061_indian_smb_crm.sql` using the Supabase CLI or SQL Editor (`061_indian_smb_crm.sql` adds whitelabel branding, IST business hours, `+91` contact fields, `opted_in`, `follow_up_tasks`, and `activity_logs`).
4. Build and run:

```bash
npm run typecheck
npm test
npm run dev
```

---

## Connecting the Official WhatsApp Business Cloud API Step-by-Step

1. **Create a Meta App:** Go to [Meta for Developers](https://developers.facebook.com/) → **Create App** → choose **Business** → add the **WhatsApp** product.
2. **Generate a Permanent System User Token:**
   - Open **Meta Business Suite → Business Settings → Users → System Users** → Create an Admin system user.
   - Assign your WhatsApp Business Account (WABA) and generate a permanent token with `whatsapp_business_messaging` and `whatsapp_business_management`.
3. **Save Credentials in FolloUp:**
   - Navigate to `/settings?tab=whatsapp` inside your CRM.
   - Enter your **Phone Number ID**, **WhatsApp Business Account ID (WABA ID)**, **Permanent Access Token**, and choose a **Webhook Verify Token**.
   - Click **Save Configuration** and **Test API Connection**.
4. **Configure the Webhook in Meta:**
   - In Meta Developer Dashboard → **WhatsApp → Configuration → Webhook**:
   - **Callback URL:** `https://your-domain.com/api/webhook/whatsapp` (also compatible with `/api/whatsapp/webhook`)
   - **Verify Token:** Same token saved in CRM Settings.
   - Subscribe to webhook fields: **`messages`** (covers inbound messages & `sent`/`delivered`/`read`/`failed` delivery receipts) and **`message_template_status_update`**.
5. **Create & Submit Templates for Broadcasts:**
   - Go to `/settings?tab=templates` to create Utility or Marketing templates (with opt-out footer `"Reply STOP to opt out"`), submit for Meta approval, and launch broadcasts once status is `APPROVED`.

---

## Deploying to Vercel or Hostinger VPS (Docker)

### Option A: Vercel (Next.js App Router)

1. Push your repository to GitHub / GitLab.
2. Import the repository in Vercel and configure all variables from `.env.example` (including `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ENCRYPTION_KEY`, `META_APP_SECRET`).
3. Ensure Node.js `22.x` is selected in Project Settings → General.
4. **Scheduled jobs (Wait/Delay steps + flow timeouts):** `vercel.json` registers two Vercel Crons — `GET /api/automations/cron` (03:00 UTC) and `GET /api/flows/cron` (03:30 UTC). Set `CRON_SECRET` in Vercel project settings (same value as `AUTOMATION_CRON_SECRET` is fine); Vercel sends it as `Authorization: Bearer …` and both routes accept it. Both return `503` until a secret is set.
   - **Hobby plan:** Vercel only allows cron jobs that run once per day, so Wait steps can fire up to a day late. On **Pro**, change the automations schedule in `vercel.json` to `*/5 * * * *`. Any external pinger also works — `GET` the same URLs with an `x-cron-secret: $AUTOMATION_CRON_SECRET` header.

### Option B: Hostinger VPS with Docker

A production multi-stage `Dockerfile` and `docker-compose.yml` are included:

```bash
cp .env.example .env.local
# Edit .env.local with Supabase, ENCRYPTION_KEY, META_APP_SECRET, and NEXT_PUBLIC_SITE_URL

docker compose up -d --build
```

- The container builds a standalone Next.js server on Node 22 listening on port `3000` (override host port via `HOST_PORT=3000`).
- Place Nginx or Caddy in front of port `3000` with SSL/HTTPS (Let's Encrypt) since Meta requires HTTPS for `/api/webhook/whatsapp`.

---

## Adding a New Business (Multi-Tenant Setup)

Every database table (`contacts`, `conversations`, `messages`, `pipelines`, `deals`, `broadcasts`, `automations`, `whatsapp_config`, `activity_logs`) is isolated per tenant by `account_id` with Postgres Row-Level Security (`is_account_member(account_id)`).

To onboard a new Indian business on your deployment:
1. Have the business owner sign up at `/login` (Sign Up tab) — onboarding creates a fresh `accounts` row and links their profile as `owner`.
2. In `/settings?tab=business`, customize that tenant's **Business Name**, **Logo**, **Primary Brand Colour**, **Display Number**, and **Timezone (`Asia/Kolkata`)**.
3. In `/settings?tab=whatsapp`, link their own dedicated WABA & Phone Number ID (if running multiple WABAs across different Meta Apps, comma-separate their secrets in `META_APP_SECRET`).
4. In `/settings?tab=team`, invite Admins and Agents by link — every invited teammate shares the tenant's WhatsApp inbox under their assigned role.

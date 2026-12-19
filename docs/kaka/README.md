# Kaka on FolloUp's own WhatsApp number

Kaka is the helper that answers shop owners who tap **Get a demo on WhatsApp**.
He runs a click-first journey on the official WhatsApp Business Cloud API
(reply buttons, max 3, and list messages, max 10 rows) and turns interested
owners into leads. Nothing here uses unofficial tools, QR web login or scraping.

Code: `src/lib/kaka/`

| File | What it holds |
| --- | --- |
| `knowledge.ts` | Kaka's facts: features and limits here; prices, plan features, GST, charges, referral and support hours from `src/lib/pricing/config.ts`. |
| `preflight.ts` | Double-reply and setup checks (`/api/kaka/preflight`). |
| `system-prompt.ts` | Kaka's AI prompt, built from `knowledge.ts` only. |
| `guardrails.ts` | STOP/START/menu/back/human/language commands, tax-legal check, and the reply guard that blocks any rupee amount, discount or "never banned" promise not in the config. |
| `copy.ts` | Every message in English, Hindi, Hinglish, Marathi. |
| `journey.ts` | The journey as a pure state machine (fully unit-tested). |
| `handle-inbound.ts` | Runs one turn from the webhook: load state, reply, save, write lead note. |
| `mode.ts` | `KAKA_MODE`, `KAKA_ACCOUNT_ID`, `KAKA_TEST_NUMBERS`. Off by default. |
| `transport.ts` | Mock (records only) or live (official Cloud API senders). |

State is saved per contact in `kaka_sessions` (migration 085).

## Switching it on (manual, later)

1. Apply `supabase/migrations/085_kaka_sessions_and_onboarding.sql`.
2. On Vercel, add `KAKA_ACCOUNT_ID` = the FolloUp account that has FolloUp's
   WhatsApp number connected, and `KAKA_MODE=mock`. Message the number: nothing is
   sent; the replies Kaka would send are in `kaka_sessions.mock_outbox`.
3. For a live test, set `KAKA_MODE=live` and `KAKA_TEST_NUMBERS=<your number with 91>`.
   Only that number gets replies.
4. Remove `KAKA_TEST_NUMBERS` to open it to everyone.

Before step 3, on that FolloUp account: turn off message automations
(`new_message_received`, `keyword_match`) and Flows, or they will also reply.
Check with `GET /api/kaka/preflight` while signed in as an admin of that account:
it lists any automation or Flow that would reply too, whether WhatsApp is
connected and whether migration 085 is in. In live mode Kaka also checks before
every reply and stays quiet (logged as "standing down") if a message automation
is on, so a customer never gets two replies.

In mock mode nothing is sent at all, and the normal shop AI auto-reply is also off
for this account, so reply to real customers by hand while testing.

Prices, plan features, GST, message charges, referral and support hours come from
`src/lib/pricing/config.ts`, shared with the landing page data, checkout and the
referral page. A plan feature marked `live: false` (and the referral payout while
`REFERRAL_LIVE.cashPayout` is false) keeps Kaka in "I'll confirm" mode for that item.
Typed questions use the account's own AI provider key (AI Agents); without one,
Kaka answers from the fixed topics and offers a person for anything else.
The webhook URL, the phone number and Meta settings do not change.

## Journey map

```
Owner's first message
└─ Welcome from Kaka + language list [English | हिंदी | Hinglish | मराठी]
   └─ Business type list (10 rows: Kirana, Clothes, Mobile, Medical, Hardware,
      Salon, Clinic, Restaurant/Sweets, Wholesale, Something else)
      └─ MAIN MENU  [See live demo] [Pricing] [Talk to a person]
         ├─ See live demo → sample customer enquiry for their shop type
         │    (retail / fashion / salon-clinic / food) + what lands in FolloUp
         │    [See the offer] [Main menu] [Talk to a person]
         ├─ Pricing / See the offer → plans + GST + what each plan includes
         │    + message charges + referral + "not ready yet, I'll confirm: ..."
         │    [Start onboarding] [Book a call] [Ask a question]
         │    ├─ Ask a question → topic list (What FolloUp does, Price, Referral,
         │    │    Ban safety, Payment reminders, Follow-ups, Catalogue,
         │    │    Broadcast rules, How setup works, Talk to a person)
         │    │    or a typed question → answer
         │    │    [Start onboarding] [Book a call] [Main menu]
         │    ├─ Start onboarding → name → (shop type if unknown) → city
         │    │    → consent [Yes] [No, not now] [Main menu]
         │    │    → signup link (folloup.in/signup?phone=…) [Main menu] [Talk to a person]
         │    └─ Book a call → name → (shop type) → city → consent
         │         → time [Morning] [Afternoon] [Evening] → "team will call"
         └─ Talk to a person → "team told"; Kaka goes quiet. The next message
              ("ok", "how long?") gets one holding reply, then at most one per
              30 minutes. Typing "menu" brings Kaka back.
```

Anywhere: `menu`, `back`, `human`, `language`, `STOP` (also band karo, बंद करो, नको)
and `START`. Typing works where a button is expected: numbers, keywords
("price", "kitna", "demo", "shuru") or a question. Typing is needed only for
name, city, an unlisted shop type, or a free question.

Edge cases: a button from an older message or another step ("k0:…", consent
outside the consent step) → "That button is from an earlier message" + the current
step again. After 24 hours away → "Shall we continue?" [Continue] [Main menu]
[Talk to a person]. A photo with no words → "please tap an option" + current step.
More than 80 messages in a day → hands over to the team once and stops.
Tax or legal questions → "ask your CA or lawyer". Leads are saved as a contact
note ("Kaka lead from the WhatsApp demo") with consent shown.

## Templates for outside the 24-hour window

**NEEDS META APPROVAL. Not submitted and not wired to send anything.** Send only
to leads who tapped Yes to follow-up. Kaka never sends these by itself.

Before submitting any of them:
- Fill the name variable with the lead's name, or a fallback such as "Seth". Meta
  rejects or flags empty variables; give a sample value for every variable.
- Variables must not start or end the message and must be numbered in order.
  These drafts already follow that.
- Hinglish is not its own language in WhatsApp Manager. Submit the Hinglish text
  under **Hindi (hi)**, or under English if Meta rejects it; keep each language as
  its own template version.
- For Marketing templates, add Meta's own "Stop promotions" opt-out button instead
  of a typed STOP button.

1. `kaka_lead_followup`: **Marketing**. Ready after the checks above.
   - Body (hi, Hinglish): `Namaste {{1}} ji, FolloUp se Kaka 🙏 Aapne dukaan ka WhatsApp setup shuru karne mein ruchi dikhayi thi. Kya hum madad karein?`
   - Body (en): `Namaste {{1}} ji, this is Kaka from FolloUp 🙏 You wanted to set up WhatsApp for your shop. Shall we help you finish?`
   - Sample: {{1}} = Ramesh
   - Buttons: quick reply `Haan, madad chahiye` / `Abhi nahi`, plus Meta's marketing opt-out button.
2. `kaka_call_confirm`: **Utility** (it confirms a call the person asked for and
   has no offer in it, so it fits Utility). Ready.
   - Body (hi): `Namaste {{1}} ji, aapne FolloUp team se {{2}} mein call ke liye kaha tha. Hamari team aapko call karegi. Time badalna ho to yahin reply kijiye.`
   - Body (en): `Namaste {{1}} ji, you asked the FolloUp team for a call in the {{2}}. Our team will call you. Reply here to change the time.`
   - Samples: {{1}} = Ramesh, {{2}} = morning (hi: subah)
3. `onboarding_resume`: **Marketing** (Meta usually treats "come back and finish"
   nudges as Marketing even for sign-ups). Ready after the checks above.
   - Body (hi): `Namaste {{1}} ji, aapka FolloUp setup Step {{2}} / 6 par ruka hai. Wahin se aage badhiye, jawab sab save hain.`
   - Body (en): `Namaste {{1}} ji, your FolloUp setup stopped at step {{2}} of 6. Continue where you left off; your answers are saved.`
   - Samples: {{1}} = Ramesh, {{2}} = 3
   - URL button: `Continue setup` → `https://folloup.in/onboarding`

## Onboarding (`/onboarding`)

`src/lib/onboarding/`, `src/components/onboarding/`, `src/app/onboarding/`,
`src/app/api/onboarding/`. Progress is saved in `account_onboarding` (migration 085)
after every step; reopening resumes at the first open step.

1. Business type (tap) — required
2. Shop name, owner name, city — required
3. Business WhatsApp number (+91) and the language Kaka replies in — required
4. Products or services, up to 10 with price — optional, Skip
5. Payment reminder preference — optional, Skip (saved only; no reminders are sent yet)
6. Test and go live: WhatsApp connected, Kaka replies on, products added,
   test message received, with a "Test on WhatsApp" link — then Go live
→ Success: what is ready, what Kaka does first, "Test on WhatsApp".

New sign-ups land on `/onboarding` after email confirmation; the dashboard shows
"Finish setting up your shop" until it is done.

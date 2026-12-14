# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners and small teams of price-sensitive Indian small businesses (coaching centres, home bakers, boutiques, clinics, real estate, salons). They run the business from a phone or a laptop, already live in WhatsApp, and have little patience for software. Their job each day: see who is waiting for a reply, follow up, collect payment (UPI), and bring back old customers.

## Product Purpose
FolloUp is a WhatsApp CRM built on the official WhatsApp Business Cloud API (Meta). It gives a shopkeeper one shared inbox, follow-up tasks, a pipeline, broadcasts, automations, an AI reply helper and India-specific money tools (UPI payment link, festival offers, catalogue). Success: an owner starts selling with it the same day and keeps coming back each morning.

## Positioning
Owner-first, not developer-first: a daily "Start My Day" flow, a 5-second "Demo My Business" in the owner's own business type, Hindi/Marathi/English UI, per-business UPI, lead-source QR tracking, and honest pricing with Meta charges passed through at cost. Competitors checked: ChatMitra, WATI, Interakt, AiSensy, Gupshup (mostly vendor-written claims, unverified).

## Operating Context
Used daily, often on a mobile screen, in short sessions. Hinglish is the working language of customer messages. Demo Mode (no Supabase) is used for sales demos; the live demo is hosted on Vercel.

## Capabilities and Constraints
- OFFICIAL WhatsApp Business Cloud API only. Never whatsapp-web.js, Baileys, QR scraping or personal-number automation.
- Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4, shadcn on Base UI, next-intl (en, hi, mr partial; es, pt, ko), Supabase.
- 24-hour service-window rules and opt-out handling are enforced.
- Must not regress: Start My Day send in Demo Mode (<500 ms, persisted), Pipeline WON confetti flow, Inbox AI takeover UX, Money Tools optimistic UI.
- Never ask for real .env values in chat.

## Brand Commitments
WhatsApp-adjacent visual language (greens, doodle wallpaper, chat bubbles) is a deliberate choice by the owner. The owner chose a solid deep-teal left rail and a sell-first rollout in batches.

## Evidence on Hand
19 ChatMitra screenshots supplied by the owner (reference for structure and polish, not to be copied pixel-for-pixel). Live demo at wacrm-indian-crm.vercel.app. No real customer testimonials or pricing are on hand; do not invent any.

## Product Principles
1. Lead with who needs attention today, not with data tables.
2. Plain words and one obvious next action on every screen.
3. Show real value in the first minute: sample data, ready-made templates, pre-written messages per business type.
4. Honest about cost and limits (Meta fees, 24-hour window).
5. Never break the live demo; ship in small batches.

## Accessibility & Inclusion
Devanagari must render well (Noto Sans Devanagari). Keyboard focus visible; touch-friendly targets on mobile.

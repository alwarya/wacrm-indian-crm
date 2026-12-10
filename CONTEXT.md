# CONTEXT - Continue WA CRM from here
This project was imported from GitHub because the previous Google / Antigravity account ran out of credits. Continue from this file, do not restart from scratch.

Fixed bugs - DO NOT REGRESS:
1. StartMyDayModal Send in Demo Mode must show "Message sent in Demo ✅" in <500ms, persist message + conversation + task update, must NOT show "load failed".
2. Pipeline -> WON Confetti Demo -> Sharma Boutique -> Pipeline Drag for Rs 18,500 lead must work.
3. Inbox AI Takeover UX: Header pill ("🤖 AI Replying" / "🧑 You Took Over" / "⏸️ AI Paused"), [Test AI 🧪] button in Demo Mode, and safety rule fallback ("Let me check with owner and revert 🙏" + orange "⚠️ Needs Human" badge).
4. Inbox Money Tools ([Catalogue], [Payment Link], [Appointment]) and Missed Leads ([Send Sorry + Offer]) must use optimistic instant UI in Demo Mode and { conversation_id, contact_id, message_type: 'text', content_text } in Live Mode.

Deployment & Services:
- Live URL: https://wacrm-indian-crm.vercel.app
- Stack: Next.js App Router + TypeScript + Tailwind + shadcn/ui + Supabase (Postgres/Auth/Realtime/Storage) + Official Meta WhatsApp Business Cloud API.
- Key docs: `docs/10-MIN-HINGLISH-DEMO-SCRIPT.md`

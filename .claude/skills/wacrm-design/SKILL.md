---
name: wacrm-design
description: Use when building or editing any FolloUp UI. Enforces ChatMitra-matched design system for a WhatsApp CRM for Indian SMBs. Always load before writing frontend code, polishing, or auditing UI. Reference: app.chatmitra.com dashboard, contacts, live chat, templates, campaigns, forms, billing, settings, integrations, AI chatbot, referral, role, connect modal.
---

# FolloUp Design System - ChatMitra Standard v3

FolloUp must feel instantly familiar to anyone who has used ChatMitra, but cleaner and more consistent. Do NOT use Linear / Stripe style. Use ChatMitra layout, colors, and patterns below. v3 adds Billing, Settings, Welcome Message, Integrations, AI Chatbot, Referral, Role, and Modal specs from the full screenshot set.

## 1. Non-negotiables - ChatMitra Identity

- Sidebar is narrow icon rail, NOT 240px. 108px wide, dark green, icons centered, label under icon.
- Background is pale mint, NOT white or warm grey.
- Cards are white with large radius and mint border.
- Tables have dark green header with white uppercase text.
- Chat uses WhatsApp beige doodle background, NOT plain white.
- No gradients, no purple/blue AI slop, no glassmorphism, no emoji as UI icons (emoji only inside template message previews).
- No lorem ipsum. Every visible string is translatable (English/Hindi/Marathi, see section 7). Use real data: Indian names, +91 numbers, INR, DD/MM/YYYY.
- Icons: Lucide only, except ChatMitra uses outline icons in sidebar. 1.5px stroke.

## 2. Tokens - Matched from Screenshots

### Core palette
```css
--sidebar: #033E2E;
--sidebar-active: #0A4A34;
--sidebar-hover: #0A4633;
--primary: #0A5C42;
--primary-hover: #084A35;
--primary-soft: #E6F2ED;
--secondary: #8AA99D;        /* sage button */
--secondary-hover: #7A9A8E;
--app-bg: #F2F7F5;           /* pale mint page bg */
--surface: #FFFFFF;
--surface-muted: #EDF3F0;
--card-beige: #F9F1E8;
--chat-bg: #EFE9E1;
--bubble-in: #FFFFFF;
--bubble-out: #D9FDD3;
--border: #E3EDEA;
--border-strong: #C9DAD3;
--text: #162D28;
--text-muted: #5A6B66;
--text-faint: #8A9A94;
--success: #0A5C42;
--warning: #B7791F;
--warning-soft: #FEF3C7;
--danger: #B42318;
--danger-soft: #FEECEB;
--info: #1D6FB8;
--credit-green: #00994F;
--peach: #F5C89A;            /* Edit Permissions button */
--amber: #E8A020;             /* Maturing, Conversion */
--violet: #6D5EF0;            /* Conversion stat only */
--input-bg: #F1F5F3;          /* light grey-green input in Role / Welcome */
```

### Radius, Shadow, Motion
- Card radius: 16px dashboard, 20px large panels / modal. Use 16px default.
- Button radius: 8px table actions, 10px primary CTA.
- Input radius: 10px.
- Badge / Pill radius: 999px.
- Table header radius: 8px top only.
- Shadow: `0 1px 3px rgba(3,62,46,0.06), 0 4px 16px rgba(3,62,46,0.05)` green-tinted.
- Motion: 150ms hover, 200ms open/close. Ease-out only. No bounce.
- Focus: 2px ring primary, offset 2px.

## 3. Typography - ChatMitra Style

- Page title: 24px, 700, -0.01em, 32px line-height
- Card title: 18px, 700, 24px line-height
- Section title: 16px, 700
- Body: 14px, 400, 20px line-height, text-muted for secondary
- Table header: 13px, 600, UPPERCASE, 0.04em, white
- Table body: 14px, 400
- Caption / helper: 12px, 400, text-faint
- Button: 15px, 600 for primary CTA, 14px 600 for table
- Numbers: tabular-nums
- Never below 12px. Never all-caps for body.

## 4. App Shell - Exact ChatMitra Layout

### Sidebar - 108px, dark green
- Width 108px, fixed left, bg sidebar, padding 12px 8px
- Logo: "cm" white, 32px bold, centered
- Nav item: vertical, icon 22px top, label 12px below, centered, padding 12px 4px, radius 12px
- Active: bg sidebar-active, border 1px white/20, plus 3px white left indicator
- Items: Dashboard, Contacts, Live Chat, Templates, Campaigns, WhatsApp Forms (lock), Bill & Pay, Settings, Integrations, AI Chatbot, Invite & Earn, Role, All Projects
- Bottom: small expand icon

### Top Bar - 64px, white
- Height 64px, white bg, border-bottom 1px border, sticky
- Left: hamburger 20px
- Center: pills - API Status [Unknown badge], Conversations [0 badge yellow], Quality [N/A badge]
- Right: Help: +91 94088 66594 (phone primary green bold), bell icon, avatar circle 40px dark green with white initial "A"
- Status pill: label grey 13px + badge pill 12px 600, bg #F1F5F2 for Unknown, #FEF3C7 for 0

### Page Container
- Background app-bg, padding 24px, full width
- Cards: white, 16px radius, border 1px border, padding 24px

## 5. Screen Specs - Copy These Layouts

### Dashboard - Connect + Credits
- Left card: Header banner dark green, 20px radius top, padding 20px 24px, white bold 22px title "Connect WhatsApp Business API - Manual Setup". Body white, 24px padding.
- Inside: 2 inputs side by side: WhatsApp Business Account ID + Phone Number ID, 44px, 10px radius, placeholder grey. Helper text 13px muted with info icon.
- Row: "How to connect?" link primary + dropdown, then Connect button secondary sage 44px.
- Right card: "Conversation Credits" 20px bold, text 14px muted: "1 Credit = Rs.0.20 (Platform Charge)", "Additional charges by Meta...". Big line: "100 Credits Available" in credit-green 20px bold + Recharge button primary.
- Below: 3 cards row + Tutorial Videos + 3 bottom cards: Training Session / Invite & Earn / Feedback & Credits. Each: icon box 48px light, title 16px 700, desc 14px muted, bottom CTA primary full width.

### Contacts - Table + Actions
- Top action row: 7 buttons. Primary: Import, Add Customer. Secondary sage: Broadcast (0), Manage Tags, Direct Message, Delete (0), Export. 40px, 8px radius, 14px 600, icon 16px left.
- Helper: "Drag column edges to resize - widths are saved automatically" 13px muted.
- Table: Header dark green, white uppercase 13px, height 48px. Columns: Select, NAME, MOBILE, EMAIL, TAGS, Unsubscribe, NOTES, CITY.
- Body: white, row 56px. Empty state: cloud-upload icon sage 64px, "No Customers Found" 20px 600, desc 14px muted, 2 buttons primary.
- Footer: "Rows per page: 25" + "0-0 of 0" + pagination.
- Modal "Getting Started with Contacts": white, 16px radius, 3 steps, 2 option cards: Import from CSV / Add Single Contact.

### Live Chat - 3 Columns
- Left 320px + Center flex-1 + Right 340px.
- Left: Search pill 36px "Search by Name and Mobile" + filter button dark green circle. Tabs: All (green pill active) / Unread / Replied. List item 64px, avatar 44px dark green circle white letter, name 14px 600, last message 13px muted 1 line.
- Center: chat-bg doodle. Header "Example: How conversations turn into sales" 16px muted centered. Message card white 12px radius max-width 520px. Outgoing bubble-out light green, 12px radius, padding 12px 14px, time 11px muted. Input white pill 48px.
- Right: Contact panel white. Avatar 72px dark green circle "P", name 18px 700, phone +91 muted. Buttons Block + Pause red outline. Tags pills primary-soft, primary text, 12px, with x. Notes textarea 80px, Save primary. Address card light grey, Order History: Status Delivered, Total Rs.1700.

### Templates
- Top filter bar: white card, pills Example Template (primary active) / All / Pending / Approved / Rejected. Right Create New Template primary.
- Left filter 220px white card: "Filters" 18px 700, "Trending" orange 16px 600 active on light orange bg, General, Top Rated, INDUSTRY label 12px muted, list Ecommerce, Education, Banking, Webinar, Health Care, Auto Mobile, Real Estate, Services, Non Profit.
- Cards: Outer beige card-beige 16px radius padding 12px. Inner white 12px radius, image 16:9 top, title 16px 600, body 14px. CTA: "Buy NOW" blue link or button, plus "First Message" green bold + "Edit & Use Template" primary full width.
- Keep emoji and variables like [20%], [Ayush], [Chat Mitra] in previews.

### Campaigns
- Tabs: All Campaigns (active underline green) / Shopify Campaigns. Right Create Campaign primary.
- KPI card: white 16px radius, megaphone icon green 32px, label "Total Campaigns" 14px muted, value 24px 700.
- Table same as Contacts: dark green header, columns CAMPAIGN NAME, TEMPLATE NAME, CREATED DATE, SCHEDULED DATE, TOTAL AUDIENCE, STATUS, ACTION.
- Empty state: envelope icon grey 48px, "No campaigns yet" 18px 600, desc muted.

### WhatsApp Forms / Flows
- Header card white: Title "WhatsApp Forms" 24px 700, subtitle 15px muted. Right Create a form primary.
- 3 step boxes: light mint bg, icon circle white, text 15px 600: Build your form / Send it in a chat, template or auto-reply / See every answer and save it to contacts.
- Section "Ready-made forms": 3 cards white 16px radius. Title 18px 700, desc 14px muted, phone mockup: black border 10px, radius 36px, inside "Your details" header, fields Full name * / Phone number * / City, input 40px, Next button primary full width dark green, "Screen 1 of 3" 11px muted. Bottom "Use this form" outline primary.

### Billing & Payments - NEW in v3
- Header: Left icon box dark green 40px + "Billing & Payments" 24px 700. Right: "Check Your Meta Bill" outline with Meta infinity icon + "+ Recharge Credits" primary.
- Top summary card: White 16px radius, 3 columns with vertical dividers. Col 1: CURRENT PLAN label 12px muted uppercase, "Starter" 20px 700 + Active pill mint bg green text with dot, "Started 12 December 2026" 13px muted. Col 2: CREDIT BALANCE label, "100" 32px 700 primary, "Credits available" 13px muted. Col 3: PRICING label, bullet list 14px: "Rs.0.20 per conversation credit" with green dot, "Meta API charges vary by usage" with grey dot.
- Tabs row: Choose Plan (active underline green 2px) / Recharge history / Invoices / Plan History. 16px 600, inactive muted.
- Billing toggle: Centered pill container light mint bg, radius 999px, padding 6px. Options Monthly / Quarterly / Yearly, 15px 600. Active: dark green pill white text. Below: helper "Quarterly and yearly are billed upfront for the full term. Savings are shown on each plan." 14px muted centered. Right: "Have a promo code?" link with tag icon.
- Pricing cards: 3 columns, gap 20px. Card white, 16px radius, border 1px border, padding 28px. Active Starter card: border 2px primary, "Current" pill mint. Title 22px 700 black, subtitle 15px 600 primary, price 48px 700 primary: "Free" / "Rs.917 /month" / "Rs.1,999 /month" with "/month" 18px black. Below price: 14px 600 primary lines: "Rs.0.20 per conversation + Meta API charges", Pro adds "12,000 free Messaging credits / year", Enterprise has pill "Unlimited messaging" dark green white text + "No charges - Meta charges not included".
- CTA: Starter: "Current Plan" disabled light grey bg grey text. Pro: "Start 15-Day Free Trial" outline primary, 48px. Enterprise: "Upgrade Now" outline primary, 48px.
- Below: "WHAT'S INCLUDED" label 12px muted uppercase, checklist.

### Settings - Developer Configuration - NEW in v3
- Layout: Left sub-nav 280px white, border-right 1px border, full height. Right content app-bg padding 24px.
- Sub-nav: Header "Developer Configuration" 18px 700 primary, padding 20px. Items: API Key, Webhooks, Auto Reply, Welcome Message, Quick Reply, Tags. Each: icon 20px left, label 16px 500, padding 12px 16px, radius 10px. Active: bg primary-soft, text primary, font 600, left border 3px primary, plus outer blue border 1px #3B82F6 in screenshot - in FolloUp use primary border, not blue.
- Top banner: Light mint card 16px radius, border 1px border, padding 20px 24px. Row: lightning icon primary + "Free Plan" 18px 700 + "Active" pill mint right. Desc 15px muted: "Try our premium features free! Start your free trial...". Button "Start Free Trial" primary 40px with arrow-up icon.
- Locked feature card: White, 16px radius, left border 4px primary, padding 20px 24px. Row: lock icon in mint square 40px + Title "This feature is not available on your plan" 17px 700 primary + desc "Upgrade to a higher tier to unlock this capability." 14px muted. Button "Get Started ->" primary 44px.
- Sub-tabs: Pill tabs white bg: "API Keys" active with key icon, "Configure Message" muted. 14px 600.
- API Keys card: White 16px radius, padding 20px. Header row: key icon mint square + "API Keys" 16px 700 + desc "Use these keys to authenticate API requests. Keep them secret." 14px muted + Right "+ Create Key" sage button 40px. Body empty: centered grey text "No API keys yet. Click \"Create Key\" to add one." 15px.
- Toast error: Bottom-right fixed, white bg, red left border 4px, red circle exclamation icon, text "Failed to fetch API key" 15px 600, X close. Use for API errors only, auto-dismiss 4s.

### Welcome Message - Settings Detail - NEW in v3
- Page title: "Welcome Message" 24px 700 + desc 15px muted: "Automatically greet a customer the first time they message you - send text, templates, images, videos, buttons, a location, or a contact card."
- Toggle card: White 16px radius, padding 20px. Toggle OFF grey 48x28 pill, label "Welcome message is OFF" 17px 700, helper "Only customers who message you for the first time after you switch this on get welcomed - people who messaged earlier won't, by design." with "first time after" bold.
- Re-welcome card: White, title "Re-welcome a returning customer" 16px 700, desc 14px muted, dropdown 280px: "Never - welcome each customer only once" with chevron, 15px, border, 10px radius, white bg.
- Messages section: Label "MESSAGES (1/20)" 16px 700. Layout 2 columns: Left editor 60% + Right preview 40%, gap 20px.
- Message card: White 16px radius. Header: "#1" pill dark green white text + "Message 1" 16px 700 + up/down chevron grey + trash red icon right.
- MESSAGE TYPE label 12px muted uppercase. Type tabs: 3 buttons white border, 14px 600. Active Text: border primary, bg primary-soft, text primary. Others: Template, Media / Buttons.
- Textarea: Input-bg #F1F5F3, 120px height, 12px radius, placeholder "Hi $name 👋 Welcome! How can we help you today?" 15px muted. Helper: "Use $name, $mobile, $email to personalize with the customer's details." 13px muted.
- Add message: Outline button full width, 48px, primary border, primary text, "+" icon, "Add message".
- Preview: Beige card chat-bg 16px radius, padding 16px. Label "PREVIEW - WHAT A NEW CUSTOMER RECEIVES" 13px 700 muted uppercase. Inside white bubble 12px radius: "TEXT" label with message icon primary 12px 700 + "(empty text message)" 15px.

### Integrations - Discover - NEW in v3
- Page title: "Discover" 28px 700.
- Grid: 2 columns, gap 20px. Card: White, 16px radius, padding 32px, text centered.
- Logo area: 80px height, centered. Shopify logo black/green, Google Sheets green document icon 80px.
- Title: 20px 700 dark slate, with "New" pill dark green white text 12px 600 next to Google Sheets.
- Desc: 15px muted, centered, 2 lines: Shopify "Provide live chat support to your customers & boost cart recovery", Sheets "Connect a sheet and auto-send WhatsApp messages - birthday wishes, lead follow-ups, payment reminders & more".
- CTA: "Connect" link 16px 600 primary, centered, no button bg. Hover underline.

### AI Chatbot - Chatbots - NEW in v3
- Tabs: Chatbots (active underline green) / Executions / Conversations. 16px 600, inactive muted, with icons.
- Header row: Title "Chatbots" 28px 700 left + "+ Create Chatbot" primary button right 44px.
- Empty state: Centered, padding 80px 0. Icon robot outline grey 64px. Title "Create your first AI chatbot" 22px 700. Desc "Start automating customer conversations on WhatsApp in minutes." 15px muted. Button "+ Create Chatbot" primary 44px.
- When list exists: Use same table as Contacts, with columns Name, Status, Executions, Last active.

### Invite & Earn - Referral - NEW in v3
- Title: Gift icon primary + "Invite & Earn" 24px 700.
- Top grid: Left referral card + Right wallet card, gap 20px, equal height.
- Referral card: White 16px radius, overflow hidden. Header dark green bg: "Your Referral Code" 18px 700 white + desc "Earn 20% of a friend's first payment as wallet money" 13px white/80. Body padding 20px: Code box dashed border 2px border-strong, bg #F9FAF9, radius 10px, code "CM-ASH-GJ0X9I" 22px 700 primary centered, copy icon button sage square right. Buttons row: "Copy Link" outline 44px + "Share on WhatsApp" primary 44px with share icon.
- Wallet card: White 16px radius. Header light mint bg: Wallet icon + "Wallet" 17px 700 primary. Body: Label "Available to claim" 13px muted + Row: "Rs.0" 32px 700 primary left + Right: lock icon + "Maturing" 13px muted + "Rs.0" 15px 700 amber. Progress bar: grey bg 8px height, fill 0%. Helper "Claim unlocks at Rs.1,000 (0% there)" 13px muted. Button "Claim Now" disabled light grey bg grey text 44px full width.
- Stats row: 4 cards white 16px radius, padding 20px, centered. Icon top 24px colored: Referred dark green person, Paid green rupee, Conversion violet trend, Total Earned amber wallet. Value 28px 700 colored, label 13px muted below.
- Tabs pill: Container white pill radius 999px, padding 4px. Active "Referrals" dark green pill white text. Others Rewards, Wallet Activity muted.
- Referrals table: Dark green header: Name, Joined, Status, Earned (Rs.). Empty: "No referrals yet. Share your code to get started!" 15px muted centered, padding 32px.
- How it works card: White 16px radius, title "How it works" 18px 700, numbered list 15px: "1. Share your referral code or link with other businesses", "2. When they make their first payment (a recharge or a plan), you earn 20% of it as wallet money" with "first payment" and "20%" bold, "3. Earnings are held briefly, then become claimable once your balance reaches Rs.1,000" with Rs.1,000 bold.

### Role Management - NEW in v3
- Breadcrumb: small text line above the page title, no background: "Home" 13px muted + chevron + page name 13px 600 foreground. (The full-width dark green breadcrumb bar was dropped in Dec 2026 at the owner's request: it pushed content down on phones.)
- Header row: Desc "Set up your team in 3 steps: create agents, assign roles, and set permissions." 15px muted left + Buttons right: "Create Agent" sage 40px + "Edit Permissions" peach bg #F5C89A, white text? In screenshot peach button with white text and pencil icon - in FolloUp use peach bg, text #7A4A00 for contrast.
- Stepper card: White 16px radius, padding 32px. Stepper centered: 3 circles 48px, lines 120px grey bg between. Active 1: dark green bg, white "1", ring 4px mint. Inactive 2,3: light grey bg, grey text. Labels below: "Create Agent" primary 600 active, "Assign Permissions" muted, "All Done" muted.
- Form centered: Max-width 520px. Avatar circle mint bg 64px with person+ icon primary. Title "Create Your First Agent" 22px 700 centered. Desc "Add a team member who will access your projects with specific permissions." 15px muted centered, 2 lines.
- Inputs: Label 15px 600 "Name *" / "Email *" / "Password *", input 48px, bg input-bg, border 1px transparent, radius 10px, padding 14px 16px. Password has eye icon right grey.
- CTA: "Create Agent & Continue ->" sage button 48px, white text, centered, 240px wide. Disabled state same sage with 60% opacity until valid.

### Connect Modal - NEW in v3
- Overlay: Black 50% + blur 8px, centered.
- Modal: White, 20px radius, max-width 560px, overflow hidden, shadow large.
- Header: Dark green bg, padding 28px 28px 48px, decorative circles white/10 top-left and center-right, 80px and 120px. Title "Connect Your WhatsApp Business Account" 26px 700 white, 2 lines. Subtitle "Login with Facebook Meta to get started with WhatsApp Business API" 15px white/80, 2 lines. Close X button: white circle outline top-right, 32px, X icon white.
- Icon overlap: White circle 72px, centered, margin-top -36px, shadow, inside WhatsApp speech bubble icon primary 36px. Must overlap header and body.
- Body: Padding 24px 28px 28px, text centered. Title "WhatsApp API Setup" 20px 700. Desc "Connect with Meta to set up your WhatsApp Business account and link your business phone number." 15px muted, 2 lines.
- Steps box: Light mint bg #F0F7F4, dashed border 1px #C9DAD3, radius 12px, padding 16px 20px, text left. Title "Steps Include:" 15px 700 with info icon. List 15px muted, gap 8px: "Create or select your WhatsApp Business account", "Connect your existing WhatsApp number", "Get a free WhatsApp Business number (optional)", "Set up your WhatsApp Business profile".
- Footer: Divider 1px border, then 2 buttons row: "Learn How To Connect" outline primary 48px + "Connect Now ->" primary 48px with arrow. Gap 12px, equal width.

## 6. Components - ChatMitra Rules

- Button Primary: primary bg, white text, 44px page CTA, 40px table, 36px small. 600 weight.
- Button Secondary: secondary sage bg, white text, same sizes. Used for Connect, Export, Create Key, Create Agent.
- Button Outline: white bg, primary border, primary text, for "Use this form", "Learn How To Connect", "Copy Link".
- Button Peach: peach bg, text #7A4A00, for Edit Permissions only.
- Button Disabled: light grey bg #E9ECEB, grey text #9AA5A0, no shadow.
- Input: 44px standard, 48px in Role / Welcome forms, bg white or input-bg, border 1px border, 10px radius, placeholder text-faint.
- Badge: 12px, soft bg, 600. Status: Approved success-soft, Pending warning-soft, Rejected danger-soft, Active mint, New dark green.
- Empty state: centered, 64px icon sage/grey, 20px title 600, 14px desc, 2 primary buttons. Never blank page.
- Modal: white, 20px radius, padding 28px, close X circle top-right.
- Phone mockup: border 10px #0F172A, radius 36px, shadow, inside bg chat-bg.
- Toggle: OFF grey pill 48x28, ON primary pill with white knob right.
- Stepper: circles 48px, lines 120px, active dark green, inactive light grey.
- Toast: Bottom-right fixed, white bg, red left border 4px for error, green for success, icon + text + X, auto-dismiss 4s.

## 7. Data & Copy Rules for India

- Phone: +91 98765 43210 format. Always show country code.
- Money: Rs. with Indian grouping: Rs.1,25,000, Rs.0.20 per credit, Rs.917 /month, Rs.1,999 /month. ChatMitra uses Rs.0.20, keep it.
- Date: 12 Dec 2026. Time: 4:00 pm lower-case pm in chat, 4:30 PM in tables.
- Language: UI supports English, Hindi (hi) and Marathi (mr) per the user's selection (cookie `folloup_locale`, header switcher). Never hardcode UI text: add keys to `messages/*.json` and use `useTranslations` / `getTranslations`; API errors use `getT` from `@/lib/i18n/translate-request`. en/es/pt/ko keep key parity; hi/mr must stay complete. Layouts must survive longer Devanagari strings (no fixed-width labels, allow wrapping, min 12px, line-height 1.5 for Devanagari). Template previews can stay Hinglish / Hindi / Marathi. Numbers stay Indian-grouped (Rs.1,25,000) in every language; dates DD/MM/YYYY style via locale-aware formatting.
- Examples: Priya Sharma, Example Customer 1-5, Sharma Coaching, Bakehouse by Priya, Meera Boutique, City Dental Clinic. No John Doe / Acme Corp.
- WhatsApp status: "Connected - +91 98765 43210" with green dot. If not connected, show Connect card, not modal, except first-time onboarding modal.
- Referral code format: CM-XXX-XXXXX uppercase, e.g. CM-ASH-GJ0X9I.

## 8. Premium Fixes - Where to Beat ChatMitra

Keep ChatMitra familiarity, but fix these 4 inconsistencies:
1. Radius: ChatMitra mixes 8px, 16px, 20px. In FolloUp use 16px for cards, 10px for inputs, 8px for table buttons ONLY. Modal 20px exception.
2. Button heights: ChatMitra mixes 36px to 48px. In FolloUp use 44px page CTA, 40px table, 36px small, 48px in Role / Welcome forms ONLY.
3. Typography: ChatMitra uses 3-4 weights randomly. In FolloUp use 400 body, 600 buttons, 700 headings ONLY.
4. Spacing: Use 8 / 16 / 24 only. No 13px / 17px gaps. Form inputs use 48px height in Role / Welcome, 44px elsewhere - do not mix in same screen.

## 9. Workflow with Impeccable

1. First: `/impeccable init` - record FolloUp as ChatMitra-standard WhatsApp CRM for Indian SMBs.
2. Build: One screen at a time using this skill + DESIGN.md + screenshot reference.
3. Polish: `/impeccable polish <screen> - tighten to ChatMitra tokens, fix radius and button heights`
4. Critique: `/impeccable critique <screen>`
5. Audit: `/impeccable audit` - fix P0 and P1 only, then re-polish.
6. Never polish whole app at once. One screen at a time.

## 10. What to refuse

If asked to make it more premium by adding gradients, glass, neon, 3D, big shadows, or animated backgrounds - refuse and use this system. Premium for FolloUp = ChatMitra familiarity + consistency, clarity, fast scan.

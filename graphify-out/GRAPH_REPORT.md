# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 760 files · ~592,613 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4821 nodes · 14757 edges · 207 communities (168 shown, 39 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ba89b71`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- auto-reply.ts
- send-message.ts
- openai-compatible.ts
- checkRateLimit
- @supabase/supabase-js
- message-composer.tsx
- automations/engine.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- cn
- automation-builder.tsx
- broadcast-status.ts
- pdf.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- builder
- defaults.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- ContactsPage
- messages.test.ts
- types/index.ts
- messages.test.ts
- create.ts
- phone-utils.ts
- Endpoints
- db.ts
- broadcast-core.ts
- mode.ts
- flows/types.ts
- ssrf.ts
- whatsapp/route.ts
- tags/route.ts
- api-context.ts
- 001_initial_schema.sql
- button.tsx
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- use-auth.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- inbox-filters.ts
- gst.ts
- custom-business.ts
- trigger-meta.ts
- template-validators.ts
- env
- peek-result.ts
- lead-source.ts
- translate-request.ts
- automations/templates.ts
- InteractiveBuilder
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- knowledge.ts
- use-broadcast-sending.ts
- message-bubble.tsx
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- toErrorResponse
- flows/[id]/route.ts
- flow-canvas.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- header-status-pills.tsx
- package.json
- flows/cron/route.ts
- submit/route.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- runs/page.tsx
- useAuth
- usage/route.ts
- fallback.ts
- events.ts
- callback.ts
- message-thread.tsx
- health/route.ts
- broadcast-delivery-lease.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- broadcast-audience.test.ts
- integrations/page.tsx
- paged-query.ts
- flow_runs
- ai_knowledge_chunks
- attributes
- compilerOptions
- sidebar.tsx
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- logs/page.tsx
- flows/engine.test.ts
- dropdown-menu.tsx
- locales.ts
- WACRM — Real WhatsApp Go-Live Checklist
- send/route.test.ts
- stored-key.ts
- Step2SelectAudience
- createClient
- Product
- create.test.ts
- invoices
- WACRM — WhatsApp Business CRM for Indian SMBs
- ref_node_crypto
- Message
- roles.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- template-header-handle.test.ts
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- safety.ts
- stage-sync.ts
- scopes.ts
- conversation-list.tsx
- blankButtonsPayload
- activity-grouping.ts
- words.ts
- builder
- contacts/route.test.ts
- sync/route.ts
- recharts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- contact_links
- dashboard-shell.tsx
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- next
- upload-media.ts
- vitest
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- translate.ts
- contacts.ts
- decrypt
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- postcss.config.mjs
- vercel.json
- whatsapp-config.tsx
- contact-detail-view.tsx
- broadcasts/[id]/page.tsx
- custom-value-writes.ts
- template-manager.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 183 edges
3. `Button()` - 156 edges
4. `createClient()` - 152 edges
5. `react` - 147 edges
6. `next-intl` - 139 edges
7. `lucide-react` - 130 edges
8. `next` - 128 edges
9. `useAuth()` - 112 edges
10. `Input()` - 109 edges

## Surprising Connections (you probably didn't know these)
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `load()` --calls--> `createClient()`  [EXTRACTED]
  src/app/(dashboard)/automations/[id]/logs/page.tsx → src/lib/supabase/client.ts

## Import Cycles
- None detected.

## Communities (207 total, 39 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (138): next-intl, react, sonner, AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest() (+130 more)

### Community 1 - "auto-reply.ts"
Cohesion: 0.12
Nodes (27): POST(), t, POST(), t, AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply(), hasNewerInbound() (+19 more)

### Community 2 - "send-message.ts"
Cohesion: 0.07
Nodes (42): Step1Props, Step3Props, handleSendSorryOffer(), MessageComposerProps, TemplatePickerProps, InteractiveBuilderProps, TemplateFormData, SendInteractiveArgs (+34 more)

### Community 3 - "openai-compatible.ts"
Cohesion: 0.20
Nodes (22): AnthropicResponse, generateAnthropic(), normalizeForAnthropic(), t, allowedPrivateHosts(), generateOpenAiCompatible(), request(), isReasoningModel() (+14 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.07
Nodes (46): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+38 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.09
Nodes (35): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+27 more)

### Community 6 - "message-composer.tsx"
Cohesion: 0.10
Nodes (22): MessageActions(), handleContextMenu(), QUICK_EMOJIS, CHAT_MEDIA_BUCKET, ComposerMediaKind, formatDuration(), MEDIA_CAPTION_MAX, MediaDraft (+14 more)

### Community 7 - "automations/engine.ts"
Cohesion: 0.13
Nodes (40): GET(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), executeAutomation(), executeStepsFrom() (+32 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.06
Nodes (46): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+38 more)

### Community 10 - "cn"
Cohesion: 0.05
Nodes (66): @base-ui/react, lucide-react, InvitePage(), referralCode(), NotificationsPage(), TYPE_ICON, ProjectsPage(), Turn (+58 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.13
Nodes (27): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), AutomationResources, BranchColumn(), ConditionBranches(), ConditionEditor() (+19 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (22): allowedPredecessors(), broadcastStatusConfig, isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER, recipientStatusConfig (+14 more)

### Community 13 - "pdf.ts"
Cohesion: 0.11
Nodes (17): pdf-lib, INVOICE_KIND_TITLES, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate() (+9 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (46): NewRecipient, attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+38 more)

### Community 16 - "vision.ts"
Cohesion: 0.15
Nodes (23): supabaseAdmin(), record(), describeInboundImage(), audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget (+15 more)

### Community 18 - "defaults.ts"
Cohesion: 0.13
Nodes (18): CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker(), toModelText(), VOICE_NOTE_PREFIX, AI_PROVIDER_DEFAULT_MODEL (+10 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.08
Nodes (40): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+32 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.14
Nodes (35): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+27 more)

### Community 22 - "ContactsPage"
Cohesion: 0.13
Nodes (6): ContactsPage(), handleExportCsv(), lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "types/index.ts"
Cohesion: 0.05
Nodes (40): RequireRoleProps, QuickReplyPickerProps, Member, DraftState, AuthContextValue, Profile, AccountContext, AccountRole (+32 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "create.ts"
Cohesion: 0.24
Nodes (17): AccountRow, clip(), createInvoice(), CreateInvoiceResult, INVOICE_BUCKET, localIsoDate(), financialYear(), formatInvoiceNumber() (+9 more)

### Community 27 - "phone-utils.ts"
Cohesion: 0.18
Nodes (17): checkDuplicate(), ExistingContact, findExistingContact(), isExactMatch(), isUniqueViolation(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+9 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureTable(), executeDemoQuery() (+13 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, CreateBroadcastParams, CreatedBroadcastPlan (+22 more)

### Community 31 - "mode.ts"
Cohesion: 0.20
Nodes (14): DELETE(), POST(), BUSINESS_BLUEPRINTS, resetDemoDb(), seedCustomDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME (+6 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.11
Nodes (25): applyDemoStatusUpdates(), extractInboundMessages(), GET(), maxDuration, h, stopBody, POST(), POST() (+17 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (24): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+16 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.08
Nodes (32): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+24 more)

### Community 38 - "button.tsx"
Cohesion: 0.04
Nodes (117): ForgotPasswordPage(), LoginPage(), LoginPageInner(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner(), DashboardPage() (+109 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (27): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+19 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "requireApiKey"
Cohesion: 0.17
Nodes (27): GET(), maxDuration, POST(), GET(), GET(), params, GET(), POST() (+19 more)

### Community 43 - "use-auth.tsx"
Cohesion: 0.08
Nodes (40): KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS, Sparkline(), DealCard() (+32 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.14
Nodes (26): onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_CHANGE_EVENT, BROWSER_NOTIFY_STORAGE_KEY, BrowserNotifyPermission (+18 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.14
Nodes (22): GET(), GET(), GET(), fakeSupabase(), mocks, ApiConversation, ApiMessage, serializeConversation() (+14 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 50 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, @dagrejs/dagre@^3.1.3, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, linkifyjs@^4.4.0, lucide-react@^1.70.0 (+25 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.20
Nodes (17): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), browserTimeZone() (+9 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.31
Nodes (11): applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead(), isWindowClosing(), parseInboxFilter() (+3 more)

### Community 53 - "gst.ts"
Cohesion: 0.20
Nodes (13): CreateInvoiceInput, computeInvoice(), InvoiceInputError, InvoiceKind, InvoiceLine, InvoiceLineInput, InvoiceTotals, toPaise() (+5 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.15
Nodes (23): BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid(), DEMO_SOURCES (+15 more)

### Community 55 - "trigger-meta.ts"
Cohesion: 0.12
Nodes (14): InteractiveReplyConfig(), KeywordMatchConfig(), TriggerCard(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, isKnownTrigger(), RelativeTimeKey (+6 more)

### Community 56 - "template-validators.ts"
Cohesion: 0.06
Nodes (62): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection(), initialIndustry(), PhoneCard(), renderBody() (+54 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.16
Nodes (16): ExtractedInbound, WhatsAppMessage, copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes() (+8 more)

### Community 60 - "translate-request.ts"
Cohesion: 0.19
Nodes (11): looksLikeUuid(), POST(), rpcErrorToResponse(), t, Catalogue, catalogue(), getRequestT(), merge() (+3 more)

### Community 61 - "automations/templates.ts"
Cohesion: 0.17
Nodes (14): EditAutomationPage(), load(), BuilderInitial, fromServerSteps(), ServerStepNode, DispatchInput, AUTOMATION_TEMPLATES, AutomationTemplateDefinition (+6 more)

### Community 62 - "InteractiveBuilder"
Cohesion: 0.17
Nodes (9): ButtonsEditor(), add(), Field(), InteractiveBuilder(), ListEditor(), addRow(), addSection(), allRowIds() (+1 more)

### Community 63 - "profiles"
Cohesion: 0.13
Nodes (19): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned() (+11 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.11
Nodes (24): AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt(), save(), updateStep(), cid(), newStepId() (+16 more)

### Community 66 - "knowledge.ts"
Cohesion: 0.19
Nodes (9): chunkText(), aiRequestTimeoutMs(), EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+1 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.16
Nodes (15): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+7 more)

### Community 68 - "message-bubble.tsx"
Cohesion: 0.05
Nodes (62): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageBubbleProps, MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader() (+54 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.12
Nodes (13): STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), reply(), resolve() (+5 more)

### Community 70 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.07
Nodes (50): GET(), POST(), t, GET(), ProfileRow, t, DELETE(), GET() (+42 more)

### Community 73 - "flows/[id]/route.ts"
Cohesion: 0.23
Nodes (12): DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody, requireOwnership(), t, DANGLING_NODES (+4 more)

### Community 74 - "flow-canvas.tsx"
Cohesion: 0.07
Nodes (62): FlowEditorPage(), FlowBuilder(), NodeCard(), ADD_NODE_TYPES, FlowCanvas(), FlowCanvasInner(), FlowNodeCard(), NODE_TYPES (+54 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (16): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+8 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.09
Nodes (21): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_contacts_account (+13 more)

### Community 77 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 78 - "app"
Cohesion: 0.09
Nodes (21): build, env_file, environment, healthcheck, ports, restart, NEXT_PUBLIC_APP_LOCALE, NEXT_PUBLIC_SITE_URL (+13 more)

### Community 79 - "updates"
Cohesion: 0.09
Nodes (21): dependency-type, update-types, dev-dependencies, supabase, types, dependency-name, day, interval (+13 more)

### Community 80 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 81 - "package.json"
Cohesion: 0.07
Nodes (26): author, bugs, url, clsx@^2.1.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2, linkify-react@^4.4.0, react-dom@19.2.4 (+18 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.22
Nodes (8): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), markRunTimedOut()

### Community 83 - "submit/route.ts"
Cohesion: 0.16
Nodes (15): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+7 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.14
Nodes (13): buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave(), handleTest(), keyPayload(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus (+5 more)

### Community 85 - "steps"
Cohesion: 0.10
Nodes (20): name, runs-on, steps, concurrency, cancel-in-progress, group, jobs, apply (+12 more)

### Community 86 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 87 - "flows/validate.ts"
Cohesion: 0.18
Nodes (17): AUTO_ADVANCING_NODE_TYPES, MAX_AUTO_ADVANCING_CHAIN, findAutoAdvancingCycles(), successors(), visit(), FlowInput, longestAutoAdvancingChain(), lengthFrom() (+9 more)

### Community 88 - "devDependencies"
Cohesion: 0.08
Nodes (25): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.8, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4 (+17 more)

### Community 89 - "runs/page.tsx"
Cohesion: 0.27
Nodes (8): EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META, summarizePayload()

### Community 90 - "useAuth"
Cohesion: 0.04
Nodes (74): InviteRole, RolePage(), ROLES, STEPS, SettingsPage(), SettingsPageInner(), RequireRole(), buildHinglishSuggestion() (+66 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "fallback.ts"
Cohesion: 0.23
Nodes (10): decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF, checkRunTimeout(), RunTimeoutCheck, NOW, DEFAULT_FALLBACK_POLICY (+2 more)

### Community 93 - "events.ts"
Cohesion: 0.67
Nodes (4): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.11
Nodes (28): InboxPage(), InboxPageInner(), ConversationItemProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions (+20 more)

### Community 96 - "health/route.ts"
Cohesion: 0.22
Nodes (11): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, DOT_CLASS, getPhoneNumberHealth(), MessagingLimit (+3 more)

### Community 97 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.13
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.19
Nodes (19): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), POST() (+11 more)

### Community 101 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 103 - "paged-query.ts"
Cohesion: 0.23
Nodes (9): Recorded, chunk(), fetchAllInChunks(), fetchAllPages(), fetchPagesUpTo(), IN_CHUNK_SIZE, PAGE_SIZE, PageResult (+1 more)

### Community 104 - "flow_runs"
Cohesion: 0.20
Nodes (15): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+7 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (13): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at, public.match_ai_knowledge_fts() (+5 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "sidebar.tsx"
Cohesion: 0.27
Nodes (9): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+1 more)

### Community 109 - "automation_pending_executions"
Cohesion: 0.21
Nodes (14): automation_logs, automation_pending_executions, automation_steps, automations, idx_automation_logs_automation, idx_automation_logs_user, idx_automation_pending_due, idx_automation_steps_automation_id (+6 more)

### Community 110 - "Using this template"
Cohesion: 0.12
Nodes (14): Dev-loop reference, Fork and run, If you maintain a public fork, Keeping your fork up to date, Licensing, Reporting bugs in the upstream template, Reporting security issues, Upstream pull requests (+6 more)

### Community 111 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 112 - "broadcast-audience.ts"
Cohesion: 0.19
Nodes (19): useBroadcastSending(), resolveAudience(), upsertCsvContacts(), AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator (+11 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.10
Nodes (16): h, setStatus(), closureForActiveRun(), createFakeDb(), from(), FakeTables, Filter, readColumn() (+8 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.20
Nodes (11): TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan (+3 more)

### Community 116 - "logs/page.tsx"
Cohesion: 0.27
Nodes (9): AutomationLogsPage(), load(), StatusBadge(), StepRow(), ExecuteArgs, formatRelative(), Automation, AutomationLog (+1 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.17
Nodes (23): AutomationCard(), AddButton(), NEW_ITEMS, OverviewHeader(), partOfDay(), WhatsAppHealthChip(), AddNodeButton(), CanvasAddNodeButton() (+15 more)

### Community 119 - "locales.ts"
Cohesion: 0.27
Nodes (8): AppLocale, isAppLocale(), LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, mergeMessages(), Messages

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.test.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "stored-key.ts"
Cohesion: 0.36
Nodes (6): canReuseStoredAiKey(), sameEndpoint(), StoredAiCredentials, AiProvider, AiUsage, LogAiUsageArgs

### Community 123 - "Step2SelectAudience"
Cohesion: 0.06
Nodes (33): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), handleImport(), countOptedOutContacts() (+25 more)

### Community 124 - "createClient"
Cohesion: 0.09
Nodes (35): BillingPage(), NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), Step1ChooseTemplate(), fetchTemplates(), calculateReach(), CustomFieldsPanel() (+27 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "create.test.ts"
Cohesion: 0.22
Nodes (6): ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 127 - "invoices"
Cohesion: 0.39
Nodes (6): idx_invoices_account_created, idx_invoices_contact, idx_products_account_active, idx_products_account_sku, invoices, products

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 130 - "Message"
Cohesion: 0.31
Nodes (6): MediaLightboxProps, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem, MediaGalleryKind

### Community 131 - "roles.ts"
Cohesion: 0.35
Nodes (13): AuthProvider(), sleep(), CanAction, useCan(), ACCOUNT_ROLES, canDeleteAccount(), canEditSettings(), canManageMembers() (+5 more)

### Community 132 - "10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur""
Cohesion: 0.20
Nodes (9): 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur", 1. Demo My Business (0:00 – 0:30 | 30 sec), 2. Morning Dashboard (0:30 – 1:30 | 1 min), 3. Start My Day (1:30 – 2:30 | 1 min), 4. Inbox + AI Takeover & Safety (2:30 – 3:30 | 1 min), 5. Sales Pipeline WON Confetti (3:30 – 4:30 | 1 min), 6. Catalogue + UPI Payment Link + Appointment (4:30 – 5:30 | 1 min), 7. Festive Broadcasts + Per-Person Receipts (5:30 – 6:30 | 1 min) (+1 more)

### Community 133 - "Auth emails: confirmation and password-reset links"
Cohesion: 0.20
Nodes (9): Auth emails: confirmation and password-reset links, Hosted Supabase (supabase.com), Local Supabase CLI (`supabase start`), Opening the link on another device, Related, Self-hosted Supabase (Docker), Symptoms → causes, What Supabase needs (+1 more)

### Community 134 - "server.json"
Cohesion: 0.20
Nodes (9): description, name, packages, repository, source, subfolder, url, $schema (+1 more)

### Community 135 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, format, format:check, lint, start, test (+2 more)

### Community 136 - "template-header-handle.test.ts"
Cohesion: 0.15
Nodes (10): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), t, RFC-1918 (+2 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.09
Nodes (38): POST(), t, engineSendInteractive(), engineSendTemplate(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta() (+30 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 141 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 142 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "conversation-list.tsx"
Cohesion: 0.12
Nodes (25): handleBulkTag(), toggleTag(), handleSubmit(), ContactSidebar(), toggleBlock(), ContactSidebarProps, ConversationItem(), ConversationList() (+17 more)

### Community 144 - "blankButtonsPayload"
Cohesion: 0.29
Nodes (8): blankConfig(), toStepConfig(), blankButtonsPayload(), blankListPayload(), switchKind(), emptyDraft(), openCreate(), openEdit()

### Community 145 - "activity-grouping.ts"
Cohesion: 0.31
Nodes (6): groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB, loadActivity()

### Community 146 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 147 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 149 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "dashboard-shell.tsx"
Cohesion: 0.23
Nodes (10): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+2 more)

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.11
Nodes (13): handleDemoLaunch(), handleSubmit(), DemoBanner(), handleClearDemoAndConnect(), handleSwitchRole(), disableDemoModeBrowser(), enableDemoModeBrowser(), getDemoUserFromCookieHeader() (+5 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 162 - "next"
Cohesion: 0.07
Nodes (32): nextConfig, SECURITY_HEADERS, withNextIntl, next, POST(), POST(), POST(), t (+24 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.08
Nodes (34): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+26 more)

### Community 164 - "vitest"
Cohesion: 0.07
Nodes (16): @supabase/supabase-js, vitest, ROW, FakeState, h, BuilderCall, createClient, makeClient() (+8 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "translate.ts"
Cohesion: 0.11
Nodes (19): date-fns, dateLocales, themeState, buildHandoffSummary(), truncate(), Catalogue, getT(), loadCatalogue() (+11 more)

### Community 170 - "contacts.ts"
Cohesion: 0.14
Nodes (23): PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError, ContactInput (+15 more)

### Community 171 - "decrypt"
Cohesion: 0.13
Nodes (21): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+13 more)

### Community 203 - "whatsapp-config.tsx"
Cohesion: 0.13
Nodes (16): AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig(), Accordion() (+8 more)

### Community 205 - "contact-detail-view.tsx"
Cohesion: 0.09
Nodes (31): AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), ContactDetailView(), ContactDetailViewProps, NodeEditSheet() (+23 more)

### Community 206 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (32): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+24 more)

### Community 209 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 214 - "template-manager.tsx"
Cohesion: 0.07
Nodes (26): class-variance-authority, TemplatesPage(), TagManager(), fetchTags(), handleCreate(), CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES (+18 more)

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6585`, `RFC-1918`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1600 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `auto-reply.ts`, `send-message.ts`, `openai-compatible.ts`, `checkRateLimit`, `@supabase/supabase-js`, `message-composer.tsx`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `meta-api.ts`, `vision.ts`, `defaults.ts`, `webhook/route.ts`, `ContactsPage`, `messages.test.ts`, `messages.test.ts`, `create.ts`, `phone-utils.ts`, `broadcast-core.ts`, `mode.ts`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `requireApiKey`, `use-auth.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `automations/new/page.tsx`, `inbox-filters.ts`, `gst.ts`, `template-validators.ts`, `peek-result.ts`, `lead-source.ts`, `webhook/route.test.ts`, `builder-tree.test.ts`, `knowledge.ts`, `use-broadcast-sending.ts`, `message-bubble.tsx`, `automations/engine.test.ts`, `interactive.ts`, `toErrorResponse`, `flows/[id]/route.ts`, `flow-canvas.tsx`, `template-webhook.ts`, `header-status-pills.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `usage/route.ts`, `fallback.ts`, `events.ts`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `broadcast-delivery-lease.ts`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `flows/[id]/route.test.ts`, `flows/engine.test.ts`, `send/route.test.ts`, `stored-key.ts`, `Step2SelectAudience`, `createClient`, `create.test.ts`, `ref_node_crypto`, `Message`, `roles.ts`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `flows/meta-send.ts`, `dispatch.test.ts`, `safety.ts`, `stage-sync.ts`, `scopes.ts`, `conversation-list.tsx`, `activity-grouping.ts`, `contacts/route.test.ts`, `sync/route.ts`, `error-screen.tsx`, `next`, `upload-media.ts`, `translate.ts`, `contacts.ts`, `decrypt`, `custom-value-writes.ts`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6585` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.038579720040969614 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `auto-reply.ts`, `checkRateLimit`, `@supabase/supabase-js`, `automations/engine.ts`, `whatsapp/config/route.ts`, `cn`, `automation-builder.tsx`, `webhook/route.ts`, `sync/route.ts`, `messages.test.ts`, `dashboard-shell.tsx`, `broadcast-core.ts`, `mode.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `use-theme.tsx`, `requireApiKey`, `decrypt`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `translate-request.ts`, `automations/templates.ts`, `toErrorResponse`, `flows/[id]/route.ts`, `flow-canvas.tsx`, `contact-detail-view.tsx`, `broadcasts/[id]/page.tsx`, `header-status-pills.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `runs/page.tsx`, `useAuth`, `usage/route.ts`, `message-thread.tsx`, `health/route.ts`, `invitations/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `billing/page.tsx`, `logs/page.tsx`, `dropdown-menu.tsx`, `locales.ts`, `send/route.test.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `auto-reply.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12473572938689217 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `vitest` to `Button`, `auto-reply.ts`, `send-message.ts`, `checkRateLimit`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-status.ts`, `vision.ts`, `activity-grouping.ts`, `defaults.ts`, `webhook/route.ts`, `create.ts`, `phone-utils.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `contacts.ts`, `use-auth.tsx`, `message-status-sync.ts`, `dependencies`, `translate-request.ts`, `knowledge.ts`, `message-bubble.tsx`, `toErrorResponse`, `template-webhook.ts`, `package.json`, `submit/route.ts`, `template-manager.tsx`, `useAuth`, `fallback.ts`, `callback.ts`, `message-thread.tsx`, `broadcast-delivery-lease.ts`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `stored-key.ts`, `Step2SelectAudience`, `create.test.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06568832983927324 - nodes in this community are weakly interconnected._
# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 760 files · ~593,211 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4831 nodes · 14764 edges · 226 communities (183 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `643df4d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- react
- send-message.ts
- ai/types.ts
- checkRateLimit
- @supabase/supabase-js
- invoice-settings.tsx
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- node-config-form.tsx
- automation-builder.tsx
- broadcast-status.ts
- pdf.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- decrypt
- auto-reply.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- ContactsPage
- messages.test.ts
- AccountRole
- messages.test.ts
- knowledge/route.ts
- contacts.ts
- Endpoints
- db.ts
- broadcast-core.ts
- mode.ts
- flows/types.ts
- deliver.ts
- whatsapp/route.ts
- tags/route.ts
- api-context.ts
- 001_initial_schema.sql
- button.tsx
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- lucide-react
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
- automations/page.tsx
- template-validators.ts
- env
- peek-result.ts
- lead-source.ts
- flow-canvas.tsx
- automations/new/page.tsx
- InteractiveBuilder
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- message-bubble.tsx
- use-broadcast-sending.ts
- download.ts
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- toErrorResponse
- requireRole
- flow-editor-state.tsx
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
- members-tab.tsx
- createClient
- usage/route.ts
- resolve-import-tags.ts
- webhooks/route.ts
- callback.ts
- message-thread.tsx
- account.ts
- broadcasts/[id]/page.tsx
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
- flow-builder.tsx
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- next-intl
- flows/engine.test.ts
- dropdown-menu.tsx
- locales.ts
- WACRM — Real WhatsApp Go-Live Checklist
- business-reaction.ts
- stored-key.ts
- Step2SelectAudience
- isValidUpiId
- Product
- create.test.ts
- MessageTemplate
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
- wa-identity.ts
- flow-builder.tsx
- business-reaction.ts
- library.ts
- words.ts
- builder
- contacts/route.test.ts
- sync/route.ts
- template-components.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- DealForm
- contact_links
- dashboard-shell.tsx
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- transcribe.ts
- translate-request.ts
- upload-media.ts
- vitest
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- translate.ts
- contactSearchFilter
- decrypt
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- run-integrity.test.ts
- filename.ts
- postcss.config.mjs
- vercel.json
- broadcast-status.ts
- encryption.ts
- flow-canvas.tsx
- proxy-response-headers.ts
- meta-send.test.ts
- AutomationTriggerType
- ContactDetailView
- template-message-view.ts
- TemplateManager
- notifications
- SendListForm
- eslint.config.mjs
- template-status.ts
- handleOpenChange
- repository
- clsx
- linkifyjs@^4.4.0
- qrcode
- @supabase/ssr
- message_templates_account_name_language_key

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
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `remove()` --calls--> `createClient()`  [EXTRACTED]
  src/components/settings/invoice-settings.tsx → src/lib/supabase/client.ts

## Import Cycles
- None detected.

## Communities (226 total, 43 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (122): ContactWithTags, PAGE_SIZE_OPTIONS, describeTrigger(), EmptyState(), FlowCard(), FlowRow, FlowsPage(), STATUS_COLORS (+114 more)

### Community 1 - "react"
Cohesion: 0.08
Nodes (37): react, buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), MorningCockpitProps, StaffRankEntry, FollowUpStoryItem, resolveFollowUpTargets() (+29 more)

### Community 2 - "send-message.ts"
Cohesion: 0.07
Nodes (40): handleSendSorryOffer(), InteractiveBuilderProps, engineSendTemplate(), engineSendText(), SendInput, SendInteractiveArgs, SendTemplateArgs, SendTextArgs (+32 more)

### Community 3 - "ai/types.ts"
Cohesion: 0.11
Nodes (38): AI_PROVIDER_DEFAULT_MODEL, aiRequestTimeoutMs(), HANDOFF_SENTINEL, MAX_OUTPUT_TOKENS, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts() (+30 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.09
Nodes (43): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+35 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.08
Nodes (42): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+34 more)

### Community 6 - "invoice-settings.tsx"
Cohesion: 0.08
Nodes (25): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+17 more)

### Community 7 - "types/index.ts"
Cohesion: 0.06
Nodes (57): POST(), DraftState, appendResults(), AwaitingReplyInput, evaluateCondition(), ExecuteArgs, executeAutomation(), executeStepsFrom() (+49 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (42): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+34 more)

### Community 10 - "node-config-form.tsx"
Cohesion: 0.10
Nodes (36): ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT, Step3Personalize() (+28 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.11
Nodes (30): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), blankConfig(), BranchColumn(), ConditionBranches(), ContactFieldSelect() (+22 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (23): allowedPredecessors(), broadcastStatusConfig, getRecipientStatus(), isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+15 more)

### Community 13 - "pdf.ts"
Cohesion: 0.11
Nodes (17): pdf-lib@^1.17.1, pdf-lib, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate() (+9 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (48): attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+40 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 17 - "decrypt"
Cohesion: 0.12
Nodes (17): DELETE(), EDITABLE_STATUSES, isDryRun(), PATCH(), t, makeSupabaseMock(), builder(), meta (+9 more)

### Community 18 - "auto-reply.ts"
Cohesion: 0.09
Nodes (28): supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply(), record(), hasNewerInbound(), sendHoldingReply(), showTypingIndicator() (+20 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.11
Nodes (31): @supabase/supabase-js, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+23 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.11
Nodes (37): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+29 more)

### Community 22 - "ContactsPage"
Cohesion: 0.13
Nodes (6): ContactsPage(), handleExportCsv(), lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "AccountRole"
Cohesion: 0.25
Nodes (8): RequireRoleProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, AccountInvitation, Profile

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "knowledge/route.ts"
Cohesion: 0.27
Nodes (13): createInvoice(), financialYear(), formatInvoiceNumber(), formatRupees(), InvoiceInputError, BY_CODE, gstinCheckChar(), gstinStateCode() (+5 more)

### Community 27 - "contacts.ts"
Cohesion: 0.08
Nodes (38): checkDuplicate(), handleSubmit(), addContactTags(), ApiContact, ContactError, ContactInput, findOrCreateContact(), RawTagJoin (+30 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.14
Nodes (28): DELETE(), dynamic, GET(), POST(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview() (+20 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+22 more)

### Community 31 - "mode.ts"
Cohesion: 0.16
Nodes (15): POST(), seedCustomDemoDb(), CustomDemoBusinessConfig, DEMO_ADMIN_ID, DEMO_AGENT_ID, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+7 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "deliver.ts"
Cohesion: 0.09
Nodes (23): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+15 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.13
Nodes (19): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), GET(), maxDuration, h, stopBody, POST() (+11 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (23): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+15 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "button.tsx"
Cohesion: 0.03
Nodes (147): RFC-4180, class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, AgentsPage(), Tab, BillingPage(), BroadcastDetailPage() (+139 more)

### Community 39 - "conversations"
Cohesion: 0.08
Nodes (31): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+23 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "requireApiKey"
Cohesion: 0.17
Nodes (25): GET(), maxDuration, POST(), GET(), PATCH(), POST(), mocks, GET() (+17 more)

### Community 43 - "lucide-react"
Cohesion: 0.05
Nodes (64): @dnd-kit/core, InvitePage(), referralCode(), NotificationsPage(), TYPE_ICON, RequireRole(), AutomationResources, ContactDetailViewProps (+56 more)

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
Nodes (31): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+23 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, @dagrejs/dagre@^3.1.3, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/utilities@^3.2.2, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.32
Nodes (10): set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE, listTimeZones(), minutesInTimeZone() (+2 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.31
Nodes (11): applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead(), isWindowClosing(), parseInboxFilter() (+3 more)

### Community 53 - "gst.ts"
Cohesion: 0.19
Nodes (17): AccountRow, clip(), CreateInvoiceInput, CreateInvoiceResult, INVOICE_BUCKET, computeInvoice(), INVOICE_KIND_TITLES, InvoiceKind (+9 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.15
Nodes (23): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+15 more)

### Community 55 - "automations/page.tsx"
Cohesion: 0.14
Nodes (19): AutomationCard(), AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER (+11 more)

### Community 56 - "template-validators.ts"
Cohesion: 0.28
Nodes (18): collectVariableSlots(), renderBodyPreview(), assertBodyContiguous(), countButtonsByType(), extractTemplateVariables(), extractVariableIndices(), HeaderValidationResult, isNamedVariable() (+10 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.23
Nodes (11): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+3 more)

### Community 60 - "flow-canvas.tsx"
Cohesion: 0.13
Nodes (17): GET(), POST(), t, looksLikeUuid(), POST(), rpcErrorToResponse(), t, GET() (+9 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.22
Nodes (14): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, AUTOMATION_TEMPLATES, AutomationTemplateDefinition (+6 more)

### Community 62 - "InteractiveBuilder"
Cohesion: 0.18
Nodes (8): ButtonsEditor(), add(), Field(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.11
Nodes (23): AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt(), save(), updateStep(), newStepId(), ResourcesProvider() (+15 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.17
Nodes (23): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+15 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.14
Nodes (19): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+11 more)

### Community 68 - "download.ts"
Cohesion: 0.13
Nodes (21): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.10
Nodes (24): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply(), resumePendingExecution() (+16 more)

### Community 70 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.10
Nodes (32): POST(), t, DELETE(), GET(), Params, PATCH(), t, describeError() (+24 more)

### Community 73 - "requireRole"
Cohesion: 0.17
Nodes (16): DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody, requireOwnership(), t, validateIfActive() (+8 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.15
Nodes (25): FlowEditorPage(), FlowCanvas(), NodeData, FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia() (+17 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (16): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+8 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.11
Nodes (18): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_contacts_account (+10 more)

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
Cohesion: 0.13
Nodes (18): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, bottomNavItems, NavItem (+10 more)

### Community 81 - "package.json"
Cohesion: 0.10
Nodes (19): author, bugs, url, @dnd-kit/sortable@^10.0.0, @pdf-lib/fontkit@^1.1.1, tw-animate-css@^1.4.0, description, engines (+11 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.23
Nodes (7): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual()

### Community 83 - "submit/route.ts"
Cohesion: 0.16
Nodes (15): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+7 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.14
Nodes (12): buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave(), handleTest(), keyPayload(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus (+4 more)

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
Cohesion: 0.10
Nodes (20): devDependencies, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/qrcode@^1.5.6, @types/react@^19 (+12 more)

### Community 89 - "members-tab.tsx"
Cohesion: 0.09
Nodes (30): EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META, summarizePayload() (+22 more)

### Community 90 - "createClient"
Cohesion: 0.05
Nodes (87): sonner, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage() (+79 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "resolve-import-tags.ts"
Cohesion: 0.23
Nodes (10): decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF, checkRunTimeout(), RunTimeoutCheck, NOW, DEFAULT_FALLBACK_POLICY (+2 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (14): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+6 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.11
Nodes (27): InboxPage(), InboxPageInner(), ConversationItemProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions, ContactFilters (+19 more)

### Community 96 - "account.ts"
Cohesion: 0.10
Nodes (25): GET(), ProfileRow, t, GET(), PATCH(), t, GET(), POST() (+17 more)

### Community 97 - "broadcasts/[id]/page.tsx"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.26
Nodes (13): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS (+5 more)

### Community 101 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.33
Nodes (4): Icon, IntegrationsPage(), LIVE, SOON

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "flow_runs"
Cohesion: 0.20
Nodes (16): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+8 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (13): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at, public.match_ai_knowledge_fts() (+5 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "flow-builder.tsx"
Cohesion: 0.16
Nodes (21): EntryPicker(), FlowBuilder(), KeywordsInput(), NodeCard(), NodeConfigWithAdvanced(), TriggerPanel(), useFlowEditor(), groupNodeTypesByCategory() (+13 more)

### Community 109 - "automation_pending_executions"
Cohesion: 0.17
Nodes (16): automation_logs, automation_pending_executions, automation_steps, automations, idx_automation_logs_automation, idx_automation_logs_user, idx_automation_pending_due, idx_automation_steps_automation_id (+8 more)

### Community 110 - "Using this template"
Cohesion: 0.12
Nodes (14): Dev-loop reference, Fork and run, If you maintain a public fork, Keeping your fork up to date, Licensing, Reporting bugs in the upstream template, Reporting security issues, Upstream pull requests (+6 more)

### Community 111 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 112 - "broadcast-audience.ts"
Cohesion: 0.21
Nodes (16): calculateReach(), AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator, fetchAllContacts(), fetchAudienceContactIds() (+8 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.31
Nodes (8): TABS, TERM_MONTHS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan, PlanId, PLANS

### Community 116 - "next-intl"
Cohesion: 0.05
Nodes (42): lucide-react, next-intl, AutomationLogsPage(), load(), StatusBadge(), StepRow(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage() (+34 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.14
Nodes (13): engineSendInteractive(), isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h (+5 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.19
Nodes (19): AddButton(), AddNodeButton(), CanvasAddNodeButton(), ContactSidebar(), toggleBlock(), Header(), HeaderProps, LanguageSwitcher() (+11 more)

### Community 119 - "locales.ts"
Cohesion: 0.26
Nodes (9): choose(), AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, writeLocaleCookie(), mergeMessages() (+1 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "business-reaction.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "stored-key.ts"
Cohesion: 0.27
Nodes (5): sameEndpoint(), StoredAiCredentials, AiProvider, AiUsage, LogAiUsageArgs

### Community 123 - "Step2SelectAudience"
Cohesion: 0.06
Nodes (40): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), ImportModal(), handleFileChange(), handleImport() (+32 more)

### Community 124 - "isValidUpiId"
Cohesion: 0.62
Nodes (5): handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 127 - "MessageTemplate"
Cohesion: 0.15
Nodes (17): NewRecipient, Step1Props, TemplatePickerProps, TemplateFormData, SendTemplateMessageArgs, ResolvedTemplate, buildBodyComponent(), buildButtonComponent() (+9 more)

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
Cohesion: 0.18
Nodes (11): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), ensureMediaHeaderHandle(), t (+3 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.17
Nodes (22): BroadcastResult, POST(), t, supabaseAdmin(), engineSendMedia(), engineSendText(), loadAccountMetaCredentials(), SendInput (+14 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 141 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 142 - "wa-identity.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "flow-builder.tsx"
Cohesion: 0.17
Nodes (16): date-fns, ContactSidebarProps, ConversationItem(), ConversationList(), ConversationListProps, STATUS_COLORS, DropdownMenuCheckboxItem(), ScrollArea() (+8 more)

### Community 144 - "business-reaction.ts"
Cohesion: 0.21
Nodes (10): MessageBubbleProps, MessageReactions(), MessageReactionsProps, groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW (+2 more)

### Community 145 - "library.ts"
Cohesion: 0.23
Nodes (11): applyPreset(), LIBRARY_INDUSTRIES, libraryFor(), LibraryIndustry, TEMPLATE_LIBRARY, previewWelcome(), W, WELCOME_LANGS (+3 more)

### Community 146 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 147 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 149 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 150 - "template-components.ts"
Cohesion: 0.21
Nodes (13): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+5 more)

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 154 - "DealForm"
Cohesion: 0.18
Nodes (7): DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue(), CONTACT_PICKER_LIMIT, withSelectedContact()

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
Nodes (13): handleClearDemoAndConnect(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), createDemoClientFromTransport(), DemoTransport, RealtimeListener (+5 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "transcribe.ts"
Cohesion: 0.38
Nodes (9): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+1 more)

### Community 162 - "translate-request.ts"
Cohesion: 0.07
Nodes (22): nextConfig, SECURITY_HEADERS, withNextIntl, next, POST(), t, GET(), POST() (+14 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.14
Nodes (18): handleLogoUpload(), handleHeaderMediaFile(), buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, uploadAccountMedia(), UploadAccountMediaResult (+10 more)

### Community 164 - "vitest"
Cohesion: 0.11
Nodes (12): vitest, handleContextMenu(), BuilderCall, createClient, makeClient(), AssignmentResult, resolveAssignmentResult(), ContextMenuOrigin (+4 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "translate.ts"
Cohesion: 0.12
Nodes (15): themeState, buildHandoffSummary(), truncate(), groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB (+7 more)

### Community 170 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 171 - "decrypt"
Cohesion: 0.19
Nodes (16): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+8 more)

### Community 177 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 178 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

### Community 203 - "broadcast-status.ts"
Cohesion: 0.13
Nodes (16): AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig(), Accordion() (+8 more)

### Community 204 - "encryption.ts"
Cohesion: 0.35
Nodes (5): isDemoEnvForced(), encrypt(), isLegacyFormat(), resolveKey(), resolveVerifyTokenForSave()

### Community 205 - "flow-canvas.tsx"
Cohesion: 0.10
Nodes (29): ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeEditSheet(), slotColor(), CloseLabel(), Sheet() (+21 more)

### Community 206 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 207 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 208 - "AutomationTriggerType"
Cohesion: 0.31
Nodes (8): EditAutomationPage(), load(), BuilderInitial, cid(), fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 209 - "ContactDetailView"
Cohesion: 0.13
Nodes (14): handleBulkTag(), ContactDetailView(), copyPhone(), saveCustomFields(), saveDetails(), toggleTag(), CustomValueRow, CustomValueWritePlan (+6 more)

### Community 211 - "template-message-view.ts"
Cohesion: 0.33
Nodes (6): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, IMAGE_TEMPLATE

### Community 214 - "TemplateManager"
Cohesion: 0.15
Nodes (10): TemplatesPage(), emptyButton(), TemplateManager(), addButton(), buildSubmitPayload(), changeButtonType(), fetchTemplates(), handleDemoStatusChange() (+2 more)

### Community 215 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 217 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 218 - "template-status.ts"
Cohesion: 0.40
Nodes (4): t, templateStatusConfig, TemplateStatusDisplay, MessageTemplateStatus

### Community 219 - "handleOpenChange"
Cohesion: 0.50
Nodes (4): confirm(), handleOpenChange(), pickTemplate(), resetSelection()

### Community 220 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1607 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `send-message.ts`, `ai/types.ts`, `checkRateLimit`, `@supabase/supabase-js`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `meta-api.ts`, `vision.ts`, `decrypt`, `auto-reply.ts`, `webhook/route.ts`, `ContactsPage`, `messages.test.ts`, `messages.test.ts`, `knowledge/route.ts`, `contacts.ts`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `requireApiKey`, `lucide-react`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `automations/new/page.tsx`, `inbox-filters.ts`, `gst.ts`, `custom-business.ts`, `template-validators.ts`, `peek-result.ts`, `lead-source.ts`, `webhook/route.test.ts`, `builder-tree.test.ts`, `message-bubble.tsx`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `interactive.ts`, `toErrorResponse`, `requireRole`, `flow-editor-state.tsx`, `template-webhook.ts`, `header-status-pills.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `members-tab.tsx`, `usage/route.ts`, `resolve-import-tags.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `broadcasts/[id]/page.tsx`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `flow-builder.tsx`, `flows/[id]/route.test.ts`, `flows/engine.test.ts`, `dropdown-menu.tsx`, `business-reaction.ts`, `stored-key.ts`, `Step2SelectAudience`, `isValidUpiId`, `create.test.ts`, `MessageTemplate`, `ref_node_crypto`, `Message`, `roles.ts`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `dispatch.test.ts`, `safety.ts`, `stage-sync.ts`, `wa-identity.ts`, `business-reaction.ts`, `library.ts`, `contacts/route.test.ts`, `sync/route.ts`, `template-components.ts`, `DealForm`, `error-screen.tsx`, `transcribe.ts`, `translate-request.ts`, `upload-media.ts`, `translate.ts`, `contactSearchFilter`, `decrypt`, `run-integrity.test.ts`, `filename.ts`, `encryption.ts`, `flow-canvas.tsx`, `proxy-response-headers.ts`, `meta-send.test.ts`, `ContactDetailView`, `template-message-view.ts`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-4180` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.03699170406636747 - nodes in this community are weakly interconnected._
- **Why does `next` connect `translate-request.ts` to `Button`, `checkRateLimit`, `@supabase/supabase-js`, `invoice-settings.tsx`, `types/index.ts`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `automation-builder.tsx`, `decrypt`, `webhook/route.ts`, `sync/route.ts`, `messages.test.ts`, `dashboard-shell.tsx`, `db.ts`, `broadcast-core.ts`, `mode.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `use-theme.tsx`, `requireApiKey`, `decrypt`, `lucide-react`, `browser-notify.ts`, `dependencies`, `automations/page.tsx`, `flow-canvas.tsx`, `automations/new/page.tsx`, `automations/engine.test.ts`, `toErrorResponse`, `requireRole`, `flow-editor-state.tsx`, `AutomationTriggerType`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `header-status-pills.tsx`, `members-tab.tsx`, `createClient`, `usage/route.ts`, `message-thread.tsx`, `account.ts`, `invitations/route.ts`, `integrations/page.tsx`, `billing/page.tsx`, `next-intl`, `dropdown-menu.tsx`, `locales.ts`, `business-reaction.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07624113475177305 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `webhook/route.ts` to `send-message.ts`, `checkRateLimit`, `@supabase/supabase-js`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-status.ts`, `business-reaction.ts`, `auto-reply.ts`, `contacts.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `deliver.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `translate.ts`, `lucide-react`, `message-status-sync.ts`, `dependencies`, `gst.ts`, `flow-canvas.tsx`, `toErrorResponse`, `template-webhook.ts`, `package.json`, `submit/route.ts`, `members-tab.tsx`, `createClient`, `resolve-import-tags.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `broadcasts/[id]/page.tsx`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `stored-key.ts`, `Step2SelectAudience`, `create.test.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07164404223227752 - nodes in this community are weakly interconnected._
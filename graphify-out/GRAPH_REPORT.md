# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 742 files · ~573,592 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 11, .example 3, .toml 1)

## Summary
- 4663 nodes · 14207 edges · 219 communities (176 shown, 43 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73b2e97f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- shared.tsx
- createClient
- auto-reply.ts
- toErrorResponse
- automations/[id]/route.ts
- cn
- overview.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- ai-config.tsx
- automation-builder.tsx
- broadcasts/[id]/page.tsx
- next
- encoderWorker.min.js
- meta-api.ts
- supabaseAdmin
- builder
- send-message.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- translate.ts
- messages.test.ts
- types/index.ts
- messages.test.ts
- MessageTemplate
- phone-utils.ts
- Endpoints
- db.ts
- broadcast-core.ts
- supabaseAdmin
- flows/types.ts
- ssrf.ts
- whatsapp/route.ts
- tags/route.ts
- api-context.ts
- 001_initial_schema.sql
- react
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- pipeline-board.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- inbox-filters.ts
- conversation-list.tsx
- custom-business.ts
- logs/page.tsx
- library.ts
- env
- peek-result.ts
- lead-source.ts
- InteractiveMessagePayload
- template-send-builder.ts
- isUniqueViolation
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- Step2SelectAudience
- use-broadcast-sending.ts
- message-bubble.tsx
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- chunkText
- app/layout.tsx
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- presence.ts
- package.json
- flows/cron/route.ts
- submit/route.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- runs/page.tsx
- members-tab.tsx
- usage/route.ts
- flow-editor-shell.tsx
- events.ts
- callback.ts
- inbox/page.tsx
- activity-feed.tsx
- template-validators.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- dashboard-shell.tsx
- welcome-message-settings.tsx
- paged-query.ts
- flow_runs
- ai_knowledge_chunks
- attributes
- compilerOptions
- kpi-tile.tsx
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- inbox/conversations.ts
- flows/engine.test.ts
- language-switcher.tsx
- template-components.ts
- WACRM — Real WhatsApp Go-Live Checklist
- send/route.test.ts
- kpi-row.tsx
- resolve-import-tags.ts
- Step2SelectAudience
- Product
- broadcast-audience.test.ts
- run-integrity.test.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- header-status-pills.tsx
- Message
- sidebar.tsx
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- flow-canvas.tsx
- use-unread-notifications.ts
- meta-send.test.ts
- dispatch.test.ts
- safety.ts
- stage-sync.ts
- scopes.ts
- integrations/page.tsx
- CustomFieldsPanel
- currency.ts
- notifications
- FlowCanvasInner
- SendListForm
- appearance-panel.tsx
- contactSearchFilter
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- eslint.config.mjs
- contact_links
- isValidUpiId
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- icon.tsx
- next.config.ts
- filename.ts
- vitest
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- pt-context.test.tsx
- contacts.ts
- next
- ListEditor
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- ref_node_crypto
- repository
- postcss.config.mjs
- vercel.json
- whatsapp-config.tsx
- @dagrejs/dagre
- contact-detail-view.tsx
- page-bounds.ts
- qrcode
- react-dom
- custom-value-writes.ts
- context-menu.ts
- fetchTemplates
- account.test.ts
- template-status.ts
- contacts/route.test.ts
- @dnd-kit/core

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 178 edges
3. `Button()` - 150 edges
4. `react` - 145 edges
5. `createClient()` - 142 edges
6. `next-intl` - 137 edges
7. `lucide-react` - 128 edges
8. `next` - 126 edges
9. `useAuth()` - 108 edges
10. `Input()` - 104 edges

## Surprising Connections (you probably didn't know these)
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `SelectGroup()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/select.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (219 total, 43 thin omitted)

### Community 0 - "Button"
Cohesion: 0.05
Nodes (100): next-intl, react, sonner, AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest() (+92 more)

### Community 1 - "shared.tsx"
Cohesion: 0.27
Nodes (9): groupNodeTypesByCategory(), NODE_CATEGORIES, NODE_HUE, NODE_META, NodeCategory, NodeType, summarizeNode(), ALL_TYPES (+1 more)

### Community 2 - "createClient"
Cohesion: 0.06
Nodes (48): BillingPage(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), steps, InvitePage(), referralCode() (+40 more)

### Community 3 - "auto-reply.ts"
Cohesion: 0.05
Nodes (76): @supabase/supabase-js, POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs (+68 more)

### Community 4 - "toErrorResponse"
Cohesion: 0.05
Nodes (96): RFC-6585, DELETE(), t, GET(), POST(), t, DELETE(), t (+88 more)

### Community 5 - "automations/[id]/route.ts"
Cohesion: 0.12
Nodes (22): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+14 more)

### Community 6 - "cn"
Cohesion: 0.05
Nodes (77): @base-ui/react, AutomationCard(), ContactsPage(), handleExportCsv(), PipelinesPage(), AddNodeButton(), EntryPicker(), FlowBuilder() (+69 more)

### Community 7 - "overview.ts"
Cohesion: 0.08
Nodes (30): bucketDate(), busiestBucket(), busiestHours(), Change, DashboardSummaryStats, DEFAULT_OVERVIEW_RANGE, DurationParts, FailedMessage (+22 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.06
Nodes (48): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+40 more)

### Community 10 - "ai-config.tsx"
Cohesion: 0.05
Nodes (62): TemplatesPage(), ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT (+54 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.07
Nodes (47): ADDABLE_STEPS, AddButton(), AgentSelect(), ApiStep, asInteractive(), AutomationBuilder(), save(), AutomationResources (+39 more)

### Community 12 - "broadcasts/[id]/page.tsx"
Cohesion: 0.05
Nodes (67): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+59 more)

### Community 13 - "next"
Cohesion: 0.07
Nodes (40): next, GET(), POST(), t, GET(), t, GET(), POST() (+32 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (47): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+39 more)

### Community 16 - "supabaseAdmin"
Cohesion: 0.17
Nodes (26): GET(), supabaseAdmin(), appendResults(), claimPendingExecution(), evaluateCondition(), executeAutomation(), executeStepsFrom(), expireAwaitingReplies() (+18 more)

### Community 18 - "send-message.ts"
Cohesion: 0.16
Nodes (17): findOrCreateConversation(), POST(), SendSupabase, t, GET(), decrypt(), encrypt(), isLegacyFormat() (+9 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.09
Nodes (37): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), handleReaction() (+29 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.12
Nodes (31): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+23 more)

### Community 22 - "translate.ts"
Cohesion: 0.15
Nodes (28): engineSendInteractive(), engineSendText(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta(), t, engineSendInteractiveButtons() (+20 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "types/index.ts"
Cohesion: 0.06
Nodes (44): RequireRoleProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, AwaitingReplyInput, ExecuteArgs (+36 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "MessageTemplate"
Cohesion: 0.16
Nodes (14): Step1Props, Step3Props, Step4Props, TemplatePickerProps, TemplateFormData, baseLanguage(), renderTemplateBody(), ResolvedTemplate (+6 more)

### Community 27 - "phone-utils.ts"
Cohesion: 0.23
Nodes (15): saveDetails(), checkDuplicate(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey(), pickBestPhoneMatch() (+7 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.14
Nodes (27): dynamic, GET(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated() (+19 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (23): BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams, CreatedBroadcastPlan, PlannedRecipient, db (+15 more)

### Community 31 - "supabaseAdmin"
Cohesion: 0.09
Nodes (29): @supabase/ssr, POST(), t, DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody (+21 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.06
Nodes (34): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+26 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.13
Nodes (18): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), maxDuration, h, stopBody, POST(), WhatsAppMessage (+10 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.12
Nodes (25): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+17 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "react"
Cohesion: 0.06
Nodes (88): lucide-react, ForgotPasswordPage(), LoginPage(), LoginPageInner(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+80 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (28): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+20 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.23
Nodes (15): readInitialMode(), readInitialTheme(), ThemeContext, ThemeContextValue, ThemeProvider(), onStorage(), isMode(), isThemeId() (+7 more)

### Community 42 - "requireApiKey"
Cohesion: 0.20
Nodes (22): GET(), POST(), GET(), GET(), params, POST(), DELETE(), GET() (+14 more)

### Community 43 - "pipeline-board.tsx"
Cohesion: 0.22
Nodes (14): DealCard(), DealCardProps, formatDate(), initials(), useNow(), DealFormProps, PipelineAnalyticsProps, DraggableDealCard() (+6 more)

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
Cohesion: 0.15
Nodes (21): GET(), GET(), GET(), fakeSupabase(), mocks, ApiConversation, ApiMessage, serializeConversation() (+13 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2, linkifyjs@^4.4.0 (+19 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.12
Nodes (27): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderInitial, BuilderStep, set() (+19 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.31
Nodes (11): applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead(), isWindowClosing(), parseInboxFilter() (+3 more)

### Community 53 - "conversation-list.tsx"
Cohesion: 0.18
Nodes (12): ConversationItem(), handleSendSorryOffer(), ConversationListProps, STATUS_COLORS, InboxFilter, getServiceWindow(), SERVICE_WINDOW_MS, ServiceWindow (+4 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.09
Nodes (39): DELETE(), POST(), POST(), BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf() (+31 more)

### Community 55 - "logs/page.tsx"
Cohesion: 0.17
Nodes (13): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, formatRelative() (+5 more)

### Community 56 - "library.ts"
Cohesion: 0.20
Nodes (13): applyPreset(), LIBRARY_INDUSTRIES, libraryFor(), LibraryIndustry, LibraryTemplate, TEMPLATE_LIBRARY, previewWelcome(), W (+5 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.20
Nodes (13): copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE (+5 more)

### Community 60 - "InteractiveMessagePayload"
Cohesion: 0.14
Nodes (13): MessageComposerProps, InteractiveBuilderProps, DraftState, SendInteractiveArgs, InteractiveMessagePayload, SendMessageParams, applyPendingMessageStatuses, CapturedWrites (+5 more)

### Community 61 - "template-send-builder.ts"
Cohesion: 0.27
Nodes (11): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+3 more)

### Community 62 - "isUniqueViolation"
Cohesion: 0.20
Nodes (8): mocks, isUniqueViolation(), findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script, SendMessageError

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.09
Nodes (28): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+20 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.11
Nodes (23): EditAutomationPage(), load(), addStepAt(), deleteStepAt(), moveStepAt(), updateStep(), cid(), fromServerSteps() (+15 more)

### Community 66 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (11): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, parseContactCsv(), ParseContactCsvResult (+3 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.10
Nodes (28): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+20 more)

### Community 68 - "message-bubble.tsx"
Cohesion: 0.05
Nodes (62): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageBubbleProps, MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader() (+54 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.11
Nodes (16): matchesWholeWord(), runAutomationsForTrigger(), STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches() (+8 more)

### Community 70 - "interactive.ts"
Cohesion: 0.10
Nodes (28): nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation(), validateTriggerForActivation(), ValidationIssue, walk() (+20 more)

### Community 73 - "app/layout.tsx"
Cohesion: 0.20
Nodes (10): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+2 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.26
Nodes (14): NodeData, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx (+6 more)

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

### Community 80 - "presence.ts"
Cohesion: 0.21
Nodes (12): UsePresenceResult, derivePresence(), formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel(), PresenceRow (+4 more)

### Community 81 - "package.json"
Cohesion: 0.10
Nodes (19): author, bugs, url, linkify-react@^4.4.0, shadcn@^4.21.4, @xyflow/react@^12.12.0, description, engines (+11 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.14
Nodes (16): GET(), TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), decideFallback(), FallbackAction, resolveFallbackPolicy() (+8 more)

### Community 83 - "submit/route.ts"
Cohesion: 0.07
Nodes (32): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+24 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.12
Nodes (17): AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton(), buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave() (+9 more)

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

### Community 89 - "runs/page.tsx"
Cohesion: 0.21
Nodes (11): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+3 more)

### Community 90 - "members-tab.tsx"
Cohesion: 0.06
Nodes (38): InviteRole, RolePage(), ROLES, STEPS, SettingsPage(), SettingsPageInner(), RequireRole(), PRESENCE_DOT_CLASS (+30 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flow-editor-shell.tsx"
Cohesion: 0.24
Nodes (11): FlowEditorPage(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia(), View, ProviderProps (+3 more)

### Community 93 - "events.ts"
Cohesion: 0.52
Nodes (5): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS, WebhookEvent

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "inbox/page.tsx"
Cohesion: 0.26
Nodes (11): applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp(), isTempMessage(), mergeFetchedPage(), newTempMessageId(), RESYNC_MATCH_WINDOW_MS (+3 more)

### Community 96 - "activity-feed.tsx"
Cohesion: 0.15
Nodes (13): ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize, relativeTime(), groupInboundMessages(), InboundMessageGroup (+5 more)

### Community 97 - "template-validators.ts"
Cohesion: 0.21
Nodes (21): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection(), assertBodyContiguous(), countButtonsByType(), extractVariableIndices() (+13 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.25
Nodes (14): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS (+6 more)

### Community 101 - "dashboard-shell.tsx"
Cohesion: 0.23
Nodes (10): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+2 more)

### Community 102 - "welcome-message-settings.tsx"
Cohesion: 0.19
Nodes (13): BrowserNotificationsCard(), serverPermission(), subscribePermission(), initialIndustry(), PhoneCard(), renderBody(), TemplateGallery(), AutomationRow (+5 more)

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "flow_runs"
Cohesion: 0.20
Nodes (15): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+7 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (14): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at (+6 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "kpi-tile.tsx"
Cohesion: 0.37
Nodes (10): DeltaBadge(), KpiTile(), TONE_CLASS, computeStageProbability(), Metric(), PipelineAnalytics(), Tooltip(), TooltipContent() (+2 more)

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
Nodes (19): Step2Props, BroadcastPayload, AudienceConfig, AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator (+11 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.10
Nodes (14): call(), h, h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES (+6 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.20
Nodes (11): TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan (+3 more)

### Community 116 - "inbox/conversations.ts"
Cohesion: 0.21
Nodes (12): InboxPage(), InboxPageInner(), ConversationList(), ContactFilters, CONVERSATION_SELECT, matchesContactFilters(), normalizeConversation(), normalizeConversations() (+4 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "language-switcher.tsx"
Cohesion: 0.26
Nodes (10): LanguageSwitcher(), choose(), AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, writeLocaleCookie() (+2 more)

### Community 119 - "template-components.ts"
Cohesion: 0.26
Nodes (10): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+2 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.test.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "kpi-row.tsx"
Cohesion: 0.36
Nodes (7): KpiRow(), KpiTileSkeleton(), TargetBar(), Sparkline(), compare(), ratio(), seriesValues()

### Community 123 - "resolve-import-tags.ts"
Cohesion: 0.11
Nodes (16): handleImport(), assignImportedContactTags(), ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult (+8 more)

### Community 124 - "Step2SelectAudience"
Cohesion: 0.22
Nodes (5): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), countOptedOutContacts()

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "broadcast-audience.test.ts"
Cohesion: 0.32
Nodes (5): contacts(), Request, Row, tagRows(), uuid()

### Community 127 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): closureForActiveRun(), activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "header-status-pills.tsx"
Cohesion: 0.18
Nodes (13): ConnectWhatsAppCard(), BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useWhatsAppHealth() (+5 more)

### Community 130 - "Message"
Cohesion: 0.16
Nodes (14): ConversationItemProps, MediaLightboxProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, UseRealtimeOptions, collectMediaGallery(), galleryIndexOf() (+6 more)

### Community 131 - "sidebar.tsx"
Cohesion: 0.20
Nodes (12): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+4 more)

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

### Community 136 - "flow-canvas.tsx"
Cohesion: 0.21
Nodes (15): ADD_NODE_TYPES, FlowCanvas(), FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, slotColor(), nodeColors(), NodeIconChip() (+7 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "meta-send.test.ts"
Cohesion: 0.18
Nodes (7): engineSendTemplate(), BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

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

### Community 143 - "integrations/page.tsx"
Cohesion: 0.33
Nodes (4): Icon, IntegrationsPage(), LIVE, SOON

### Community 144 - "CustomFieldsPanel"
Cohesion: 0.38
Nodes (5): CustomFieldsPanel(), handleCreate(), handleRename(), isDuplicate(), FieldRow()

### Community 145 - "currency.ts"
Cohesion: 0.39
Nodes (6): CURRENCIES, CurrencyOption, DEFAULT_CURRENCY, formatCompactNumber(), formatCurrencyShort(), t

### Community 146 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 147 - "FlowCanvasInner"
Cohesion: 0.28
Nodes (7): autoLayout(), DEFAULTS, LayoutEdge, LayoutNode, LayoutOptions, LayoutPosition, shouldAutoLayout()

### Community 149 - "appearance-panel.tsx"
Cohesion: 0.43
Nodes (5): ModeToggle(), AppearancePanel(), ModeCard(), useTheme(), MODES

### Community 150 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 154 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "isValidUpiId"
Cohesion: 0.62
Nodes (5): handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.11
Nodes (14): handleDemoLaunch(), handleSubmit(), DemoBanner(), handleClearDemoAndConnect(), handleSwitchRole(), disableDemoModeBrowser(), enableDemoModeBrowser(), getDemoUserFromCookieHeader() (+6 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 162 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

### Community 163 - "filename.ts"
Cohesion: 0.09
Nodes (32): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+24 more)

### Community 164 - "vitest"
Cohesion: 0.12
Nodes (9): vitest, CONTACT_PICKER_LIMIT, withSelectedContact(), AssignmentResult, resolveAssignmentResult(), parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN (+1 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "pt-context.test.tsx"
Cohesion: 0.25
Nodes (5): themeState, buildHandoffSummary(), truncate(), Translate, notificationText()

### Community 170 - "contacts.ts"
Cohesion: 0.17
Nodes (18): maxDuration, PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+10 more)

### Community 171 - "next"
Cohesion: 0.12
Nodes (25): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+17 more)

### Community 172 - "ListEditor"
Cohesion: 0.19
Nodes (7): ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 177 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 178 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 203 - "whatsapp-config.tsx"
Cohesion: 0.13
Nodes (17): class-variance-authority, AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig() (+9 more)

### Community 205 - "contact-detail-view.tsx"
Cohesion: 0.06
Nodes (51): AgentsPage(), Tab, handleBulkTag(), ContactWithTags, AiPlayground(), handleKeyDown(), send(), ContactDetailView() (+43 more)

### Community 206 - "page-bounds.ts"
Cohesion: 0.67
Nodes (4): lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 209 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 211 - "context-menu.ts"
Cohesion: 0.50
Nodes (3): handleContextMenu(), ContextMenuOrigin, shouldOpenTouchToolbar()

### Community 214 - "fetchTemplates"
Cohesion: 0.40
Nodes (5): buildSubmitPayload(), fetchTemplates(), handleDemoStatusChange(), handleSubmit(), handleSyncFromMeta()

### Community 215 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

### Community 216 - "template-status.ts"
Cohesion: 0.40
Nodes (4): t, templateStatusConfig, TemplateStatusDisplay, MessageTemplateStatus

## Knowledge Gaps
- **7 isolated node(s):** `RFC-4180`, `RFC-1918`, `PATH`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1547 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `shared.tsx`, `auto-reply.ts`, `toErrorResponse`, `automations/[id]/route.ts`, `cn`, `overview.ts`, `whatsapp/config/route.ts`, `broadcasts/[id]/page.tsx`, `next`, `meta-api.ts`, `send-message.ts`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `MessageTemplate`, `phone-utils.ts`, `broadcast-core.ts`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `react`, `requireApiKey`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `automations/new/page.tsx`, `inbox-filters.ts`, `conversation-list.tsx`, `custom-business.ts`, `library.ts`, `peek-result.ts`, `lead-source.ts`, `InteractiveMessagePayload`, `template-send-builder.ts`, `isUniqueViolation`, `webhook/route.test.ts`, `builder-tree.test.ts`, `Step2SelectAudience`, `use-broadcast-sending.ts`, `message-bubble.tsx`, `automations/engine.test.ts`, `interactive.ts`, `chunkText`, `flow-editor-state.tsx`, `template-webhook.ts`, `presence.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `usage/route.ts`, `events.ts`, `callback.ts`, `inbox/page.tsx`, `activity-feed.tsx`, `template-validators.ts`, `invitations/route.ts`, `paged-query.ts`, `flows/[id]/route.test.ts`, `inbox/conversations.ts`, `flows/engine.test.ts`, `template-components.ts`, `send/route.test.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`, `run-integrity.test.ts`, `header-status-pills.tsx`, `Message`, `sidebar.tsx`, `flow-canvas.tsx`, `use-unread-notifications.ts`, `meta-send.test.ts`, `dispatch.test.ts`, `safety.ts`, `stage-sync.ts`, `scopes.ts`, `currency.ts`, `FlowCanvasInner`, `contactSearchFilter`, `isValidUpiId`, `error-screen.tsx`, `next.config.ts`, `filename.ts`, `pt-context.test.tsx`, `contacts.ts`, `next`, `ref_node_crypto`, `page-bounds.ts`, `custom-value-writes.ts`, `context-menu.ts`, `account.test.ts`, `contacts/route.test.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `RFC-1918`, `PATH` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05116959064327485 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `header-status-pills.tsx`, `createClient`, `auto-reply.ts`, `toErrorResponse`, `automations/[id]/route.ts`, `cn`, `sidebar.tsx`, `whatsapp/config/route.ts`, `automation-builder.tsx`, `broadcasts/[id]/page.tsx`, `integrations/page.tsx`, `supabaseAdmin`, `send-message.ts`, `webhook/route.ts`, `messages.test.ts`, `db.ts`, `supabaseAdmin`, `icon.tsx`, `next.config.ts`, `tags/route.ts`, `whatsapp/route.ts`, `api-context.ts`, `react`, `contacts.ts`, `next`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `custom-business.ts`, `logs/page.tsx`, `isUniqueViolation`, `app/layout.tsx`, `flow-editor-state.tsx`, `contact-detail-view.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `runs/page.tsx`, `members-tab.tsx`, `usage/route.ts`, `flow-editor-shell.tsx`, `activity-feed.tsx`, `invitations/route.ts`, `dashboard-shell.tsx`, `billing/page.tsx`, `inbox/conversations.ts`, `language-switcher.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.06490384615384616 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `auto-reply.ts` to `createClient`, `Message`, `toErrorResponse`, `overview.ts`, `whatsapp/config/route.ts`, `broadcasts/[id]/page.tsx`, `next`, `send-message.ts`, `webhook/route.ts`, `translate.ts`, `MessageTemplate`, `phone-utils.ts`, `supabase-adapter.ts`, `supabaseAdmin`, `broadcast-core.ts`, `ssrf.ts`, `tags/route.ts`, `api-context.ts`, `contacts.ts`, `message-status-sync.ts`, `dependencies`, `InteractiveMessagePayload`, `isUniqueViolation`, `use-broadcast-sending.ts`, `message-bubble.tsx`, `template-webhook.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `callback.ts`, `activity-feed.tsx`, `paged-query.ts`, `broadcast-audience.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `auto-reply.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05232646834477498 - nodes in this community are weakly interconnected._
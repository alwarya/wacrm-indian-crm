# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 739 files · ~572,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 11, .example 3, .toml 1)

## Summary
- 4650 nodes · 14158 edges · 213 communities (169 shown, 44 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `24e8c962`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- flow-canvas.tsx
- createClient
- auto-reply.ts
- checkRateLimit
- broadcasts/page.tsx
- cn
- members-tab.tsx
- mcp-server/package.json
- whatsapp/config/route.ts
- ai-config.tsx
- automation-builder.tsx
- broadcasts/[id]/page.tsx
- translate-request.ts
- encoderWorker.min.js
- meta-api.ts
- roles.ts
- builder
- upload-media.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- translate.ts
- requireRole
- types/index.ts
- messages.test.ts
- send-message.ts
- phone-utils.ts
- Endpoints
- db.ts
- broadcast-core.ts
- toErrorResponse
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
- useAuth
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- inbox-filters.ts
- broadcast-recipient-webhook.ts
- custom-business.ts
- flow-builder.tsx
- library.ts
- env
- peek-result.ts
- lead-source.ts
- handoff-reply.ts
- mode.ts
- isUniqueViolation
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- Step2SelectAudience
- use-broadcast-sending.ts
- download.ts
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- chunkText
- message-bubble.tsx
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- notifications/page.tsx
- package.json
- flows/cron/route.ts
- submit/route.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- broadcast-delivery-lease.ts
- next-intl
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
- template-manager.tsx
- paged-query.ts
- flow_runs
- ai_knowledge_chunks
- attributes
- compilerOptions
- business-reaction.ts
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- inbox/conversations.ts
- flows/engine.test.ts
- template-message-view.ts
- template-components.ts
- WACRM — Real WhatsApp Go-Live Checklist
- send/route.test.ts
- patch.ts
- resolve-import-tags.ts
- handleOpenChange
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
- edges.ts
- use-unread-notifications.ts
- meta-send.test.ts
- dispatch.test.ts
- addContactTag
- AutomationTriggerType
- scopes.ts
- integrations/page.tsx
- CustomFieldsPanel
- template-header-handle.ts
- notifications
- FlowCanvasInner
- wa-identity.ts
- AccountRole
- contactSearchFilter
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- eslint.config.mjs
- contact_links
- DemoTransport
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- icon.tsx
- events/route.ts
- filename.ts
- vitest
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- handoff.ts
- contacts.ts
- next
- ListEditor
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- deliver.ts
- repository
- postcss.config.mjs
- vercel.json
- class-variance-authority
- @dagrejs/dagre
- ContactDetailView
- ContactsPage
- qrcode
- react-dom
- builder

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 177 edges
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
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (213 total, 44 thin omitted)

### Community 0 - "Button"
Cohesion: 0.05
Nodes (109): lucide-react, sonner, ContactWithTags, PAGE_SIZE_OPTIONS, describeTrigger(), EmptyState(), FlowCard(), FlowRow (+101 more)

### Community 1 - "flow-canvas.tsx"
Cohesion: 0.19
Nodes (16): ADD_NODE_TYPES, FlowNodeCard(), NODE_TYPES, NodeData, slotColor(), NODE_CATEGORIES, NODE_HUE, NODE_META (+8 more)

### Community 2 - "createClient"
Cohesion: 0.06
Nodes (47): AutomationLogsPage(), load(), StatusBadge(), StepRow(), AutomationsPage(), confirmDelete(), duplicate(), load() (+39 more)

### Community 3 - "auto-reply.ts"
Cohesion: 0.06
Nodes (70): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+62 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.06
Nodes (57): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+49 more)

### Community 5 - "broadcasts/page.tsx"
Cohesion: 0.19
Nodes (17): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), Table() (+9 more)

### Community 6 - "cn"
Cohesion: 0.05
Nodes (87): @base-ui/react, AutomationCard(), TEMPLATE_ICON, TEMPLATE_ORDER, PipelinesPage(), AddButton(), blankConfig(), OverviewHeader() (+79 more)

### Community 7 - "members-tab.tsx"
Cohesion: 0.04
Nodes (90): AgentsPage(), Tab, DashboardPage(), DashboardPageInner(), AiPlayground(), handleKeyDown(), send(), FreePlanBanner() (+82 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.05
Nodes (59): BroadcastResult, POST(), t, DELETE(), GET(), metaFailure(), POST(), resolveAccountId() (+51 more)

### Community 10 - "ai-config.tsx"
Cohesion: 0.05
Nodes (58): AiUsageCard(), Stat(), UsageResponse, WINDOWS, ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl() (+50 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.07
Nodes (40): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), save(), AutomationResources, BranchColumn(), ConditionBranches() (+32 more)

### Community 12 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (24): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+16 more)

### Community 13 - "translate-request.ts"
Cohesion: 0.08
Nodes (25): GET(), t, GET(), t, GET(), t, call(), h (+17 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (48): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+40 more)

### Community 16 - "roles.ts"
Cohesion: 0.35
Nodes (13): AuthProvider(), sleep(), CanAction, useCan(), ACCOUNT_ROLES, canDeleteAccount(), canEditSettings(), canManageMembers() (+5 more)

### Community 18 - "upload-media.ts"
Cohesion: 0.17
Nodes (14): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, UploadAccountMediaResult, downloadMedia(), kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER (+6 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.12
Nodes (27): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+19 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.12
Nodes (31): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+23 more)

### Community 22 - "translate.ts"
Cohesion: 0.10
Nodes (35): engineSendInteractive(), SendInput, SendInteractiveArgs, SendTemplateArgs, SendTextArgs, sendViaMeta(), t, engineSendInteractiveButtons() (+27 more)

### Community 23 - "requireRole"
Cohesion: 0.09
Nodes (36): GET(), POST(), t, GET(), ProfileRow, t, GET(), PATCH() (+28 more)

### Community 24 - "types/index.ts"
Cohesion: 0.06
Nodes (51): appendResults(), AwaitingReplyInput, evaluateCondition(), ExecuteArgs, executeStepsFrom(), finalizeLog(), interpolate(), matchesWholeWord() (+43 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.06
Nodes (31): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), Catalogue, IcuParseError, icuSignature() (+23 more)

### Community 26 - "send-message.ts"
Cohesion: 0.07
Nodes (38): Step1Props, Step3Props, MessageComposerProps, TemplatePickerProps, InteractiveBuilderProps, DraftState, TemplateFormData, InteractiveMessagePayload (+30 more)

### Community 27 - "phone-utils.ts"
Cohesion: 0.23
Nodes (15): saveDetails(), checkDuplicate(), handleImport(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey() (+7 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.20
Nodes (21): POST(), GET(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated(), ensureTable() (+13 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+22 more)

### Community 31 - "toErrorResponse"
Cohesion: 0.06
Nodes (66): @supabase/supabase-js, POST(), t, DELETE(), GET(), PATCH(), t, chain() (+58 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.12
Nodes (16): RFC-6052, RFC-6890, MAX_CONSECUTIVE_FAILURES, Calls, makeDb(), Row, DeliverableUrlOptions, isDeliverableUrl() (+8 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.13
Nodes (19): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), maxDuration, h, stopBody, POST(), POST() (+11 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (22): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+14 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "react"
Cohesion: 0.08
Nodes (56): react, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage() (+48 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (28): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+20 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "requireApiKey"
Cohesion: 0.20
Nodes (24): GET(), POST(), GET(), GET(), params, GET(), DELETE(), GET() (+16 more)

### Community 43 - "useAuth"
Cohesion: 0.06
Nodes (47): @dnd-kit/core, InvitePage(), referralCode(), ProjectsPage(), InviteRole, RolePage(), ROLES, STEPS (+39 more)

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
Nodes (27): dependencies, @base-ui/react@^1.9.0, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2, linkifyjs@^4.4.0 (+19 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.14
Nodes (24): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+16 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.25
Nodes (13): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+5 more)

### Community 53 - "broadcast-recipient-webhook.ts"
Cohesion: 0.20
Nodes (13): allowedPredecessors(), isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), flagBroadcastReply(), isReplyAttributable(), LatestBroadcastRecipient (+5 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "flow-builder.tsx"
Cohesion: 0.17
Nodes (15): AddNodeButton(), EntryPicker(), FlowBuilder(), NodeCard(), NodeConfigWithAdvanced(), CanvasAddNodeButton(), useFlowEditor(), groupNodeTypesByCategory() (+7 more)

### Community 56 - "library.ts"
Cohesion: 0.23
Nodes (11): applyPreset(), LIBRARY_INDUSTRIES, libraryFor(), LibraryIndustry, TEMPLATE_LIBRARY, previewWelcome(), W, WELCOME_LANGS (+3 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.10
Nodes (20): handleSave(), AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult (+12 more)

### Community 59 - "lead-source.ts"
Cohesion: 0.23
Nodes (10): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+2 more)

### Community 60 - "handoff-reply.ts"
Cohesion: 0.42
Nodes (7): DEFAULT_HOLDING_REPLIES, HOLDING_REPLY_MAX, HOLDING_REPLY_WINDOW_MS, HoldingLanguage, holdingLanguage(), holdingReplyThrottled(), pickHoldingReply()

### Community 61 - "mode.ts"
Cohesion: 0.21
Nodes (14): DELETE(), POST(), POST(), resetDemoDb(), seedCustomDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME (+6 more)

### Community 62 - "isUniqueViolation"
Cohesion: 0.20
Nodes (10): POST(), mocks, isUniqueViolation(), findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script (+2 more)

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.13
Nodes (19): addStepAt(), deleteStepAt(), moveStepAt(), updateStep(), newStepId(), StepListProps, atPath(), childPath() (+11 more)

### Community 66 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (16): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+8 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.13
Nodes (20): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+12 more)

### Community 68 - "download.ts"
Cohesion: 0.13
Nodes (21): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.09
Nodes (25): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply(), resumePendingExecution() (+17 more)

### Community 70 - "interactive.ts"
Cohesion: 0.15
Nodes (20): nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation(), validateTriggerForActivation(), ValidationIssue, walk() (+12 more)

### Community 73 - "message-bubble.tsx"
Cohesion: 0.17
Nodes (22): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+14 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.26
Nodes (15): appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx, FlowEditorProvider() (+7 more)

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

### Community 80 - "notifications/page.tsx"
Cohesion: 0.09
Nodes (29): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+21 more)

### Community 81 - "package.json"
Cohesion: 0.10
Nodes (19): author, bugs, url, linkify-react@^4.4.0, shadcn@^4.21.4, @xyflow/react@^12.12.0, description, engines (+11 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 83 - "submit/route.ts"
Cohesion: 0.08
Nodes (30): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+22 more)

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

### Community 89 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 90 - "next-intl"
Cohesion: 0.06
Nodes (50): next-intl, SettingsPage(), SettingsPageInner(), AccountAccessAlert(), ModeToggle(), ApiKeysSettings(), fmtDate(), keyStatus() (+42 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flow-editor-shell.tsx"
Cohesion: 0.26
Nodes (10): FlowEditorPage(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia(), View (+2 more)

### Community 93 - "events.ts"
Cohesion: 0.67
Nodes (4): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "inbox/page.tsx"
Cohesion: 0.21
Nodes (16): InboxPage(), InboxPageInner(), useRealtime(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp() (+8 more)

### Community 96 - "activity-feed.tsx"
Cohesion: 0.16
Nodes (12): ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize, relativeTime(), groupInboundMessages(), InboundMessageGroup, InboundMessageRow (+4 more)

### Community 97 - "template-validators.ts"
Cohesion: 0.15
Nodes (28): collectVariableSlots(), buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter (+20 more)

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

### Community 102 - "template-manager.tsx"
Cohesion: 0.07
Nodes (30): TemplatesPage(), handleLogoUpload(), initialIndustry(), PhoneCard(), renderBody(), TemplateGallery(), CATEGORIES, categoryColors (+22 more)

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

### Community 108 - "business-reaction.ts"
Cohesion: 0.20
Nodes (12): MessageBubbleProps, MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction() (+4 more)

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
Cohesion: 0.27
Nodes (14): AudienceType, countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds(), fetchExcludedIds() (+6 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.20
Nodes (11): TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan (+3 more)

### Community 116 - "inbox/conversations.ts"
Cohesion: 0.24
Nodes (7): ContactFilters, CONVERSATION_SELECT, matchesContactFilters(), normalizeConversation(), normalizeConversations(), RawContact, RawConversation

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "template-message-view.ts"
Cohesion: 0.29
Nodes (8): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateNamesInMessages(), IMAGE_TEMPLATE, TemplateButton

### Community 119 - "template-components.ts"
Cohesion: 0.26
Nodes (10): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+2 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.test.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "patch.ts"
Cohesion: 0.27
Nodes (8): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload

### Community 123 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 124 - "handleOpenChange"
Cohesion: 0.50
Nodes (4): confirm(), handleOpenChange(), pickTemplate(), resetSelection()

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 127 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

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

### Community 136 - "edges.ts"
Cohesion: 0.33
Nodes (6): applyEdgeConnection(), CanvasEdge, deriveCanvasEdges(), OutgoingSlot, patchedConfigWithoutKey(), unlinkNodeReferences()

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "meta-send.test.ts"
Cohesion: 0.18
Nodes (7): engineSendTemplate(), BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "addContactTag"
Cohesion: 0.39
Nodes (7): handleBulkTag(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag(), mutateContactTag()

### Community 141 - "AutomationTriggerType"
Cohesion: 0.31
Nodes (8): EditAutomationPage(), load(), BuilderInitial, cid(), fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 142 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "integrations/page.tsx"
Cohesion: 0.33
Nodes (4): Icon, IntegrationsPage(), LIVE, SOON

### Community 144 - "CustomFieldsPanel"
Cohesion: 0.38
Nodes (5): CustomFieldsPanel(), handleCreate(), handleRename(), isDuplicate(), FieldRow()

### Community 145 - "template-header-handle.ts"
Cohesion: 0.15
Nodes (10): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), t, RFC-1918 (+2 more)

### Community 146 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 147 - "FlowCanvasInner"
Cohesion: 0.27
Nodes (8): FlowCanvasInner(), autoLayout(), DEFAULTS, LayoutEdge, LayoutNode, LayoutOptions, LayoutPosition, shouldAutoLayout()

### Community 148 - "wa-identity.ts"
Cohesion: 0.19
Nodes (14): copyPhone(), cleanBsuid(), cleanUsername(), contactHandle(), hasUsableIdentity(), identityDisplayName(), isBusinessScopedUserId(), resolveInboundIdentity() (+6 more)

### Community 149 - "AccountRole"
Cohesion: 0.29
Nodes (7): RequireRoleProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, AccountInvitation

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

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.17
Nodes (11): handleClearDemoAndConnect(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), RealtimeListener, Transport, DemoFilterOp (+3 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 162 - "events/route.ts"
Cohesion: 0.50
Nodes (4): dynamic, GET(), getDemoEvents(), DemoRealtimeEvent

### Community 163 - "filename.ts"
Cohesion: 0.17
Nodes (19): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+11 more)

### Community 164 - "vitest"
Cohesion: 0.07
Nodes (17): nextConfig, SECURITY_HEADERS, withNextIntl, vitest, fakeSupabase(), mocks, handleContextMenu(), BuilderCall (+9 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 170 - "contacts.ts"
Cohesion: 0.17
Nodes (18): maxDuration, PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+10 more)

### Community 171 - "next"
Cohesion: 0.09
Nodes (25): next, @supabase/ssr, bad(), DELETE(), GET(), POST(), t, h (+17 more)

### Community 172 - "ListEditor"
Cohesion: 0.19
Nodes (8): slugify(), ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 177 - "deliver.ts"
Cohesion: 0.18
Nodes (12): deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, recordFailure(), WebhookEvent, buildSignatureHeader(), body, verifySignatureHeader() (+4 more)

### Community 178 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 205 - "ContactDetailView"
Cohesion: 0.08
Nodes (22): ContactDetailView(), saveCustomFields(), NodeEditSheet(), DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue() (+14 more)

### Community 206 - "ContactsPage"
Cohesion: 0.13
Nodes (6): ContactsPage(), handleExportCsv(), lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

## Knowledge Gaps
- **7 isolated node(s):** `RFC-4180`, `RFC-1918`, `PATH`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1545 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `flow-canvas.tsx`, `auto-reply.ts`, `checkRateLimit`, `members-tab.tsx`, `whatsapp/config/route.ts`, `broadcasts/[id]/page.tsx`, `translate-request.ts`, `meta-api.ts`, `roles.ts`, `upload-media.ts`, `webhook/route.ts`, `translate.ts`, `requireRole`, `messages.test.ts`, `send-message.ts`, `phone-utils.ts`, `broadcast-core.ts`, `toErrorResponse`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `react`, `requireApiKey`, `useAuth`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `automations/new/page.tsx`, `inbox-filters.ts`, `broadcast-recipient-webhook.ts`, `custom-business.ts`, `flow-builder.tsx`, `library.ts`, `peek-result.ts`, `lead-source.ts`, `handoff-reply.ts`, `isUniqueViolation`, `webhook/route.test.ts`, `builder-tree.test.ts`, `Step2SelectAudience`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `interactive.ts`, `chunkText`, `message-bubble.tsx`, `flow-editor-state.tsx`, `template-webhook.ts`, `notifications/page.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `broadcast-delivery-lease.ts`, `usage/route.ts`, `events.ts`, `callback.ts`, `inbox/page.tsx`, `activity-feed.tsx`, `template-validators.ts`, `invitations/route.ts`, `paged-query.ts`, `business-reaction.ts`, `flows/[id]/route.test.ts`, `inbox/conversations.ts`, `flows/engine.test.ts`, `template-message-view.ts`, `template-components.ts`, `send/route.test.ts`, `patch.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`, `run-integrity.test.ts`, `header-status-pills.tsx`, `Message`, `sidebar.tsx`, `edges.ts`, `use-unread-notifications.ts`, `meta-send.test.ts`, `dispatch.test.ts`, `scopes.ts`, `template-header-handle.ts`, `FlowCanvasInner`, `wa-identity.ts`, `contactSearchFilter`, `error-screen.tsx`, `filename.ts`, `handoff.ts`, `contacts.ts`, `next`, `deliver.ts`, `ContactDetailView`, `ContactsPage`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `RFC-1918`, `PATH` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.045862636540475836 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `header-status-pills.tsx`, `createClient`, `auto-reply.ts`, `checkRateLimit`, `broadcasts/page.tsx`, `cn`, `members-tab.tsx`, `sidebar.tsx`, `whatsapp/config/route.ts`, `ai-config.tsx`, `automation-builder.tsx`, `broadcasts/[id]/page.tsx`, `translate-request.ts`, `AutomationTriggerType`, `integrations/page.tsx`, `webhook/route.ts`, `requireRole`, `messages.test.ts`, `db.ts`, `broadcast-core.ts`, `toErrorResponse`, `icon.tsx`, `whatsapp/route.ts`, `tags/route.ts`, `vitest`, `api-context.ts`, `react`, `use-theme.tsx`, `contacts.ts`, `useAuth`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `mode.ts`, `isUniqueViolation`, `automations/engine.test.ts`, `flow-editor-state.tsx`, `notifications/page.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `next-intl`, `usage/route.ts`, `flow-editor-shell.tsx`, `inbox/page.tsx`, `activity-feed.tsx`, `invitations/route.ts`, `dashboard-shell.tsx`, `billing/page.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.05909090909090909 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `toErrorResponse` to `Button`, `Message`, `auto-reply.ts`, `checkRateLimit`, `members-tab.tsx`, `whatsapp/config/route.ts`, `webhook/route.ts`, `translate.ts`, `requireRole`, `send-message.ts`, `phone-utils.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `tags/route.ts`, `api-context.ts`, `contacts.ts`, `useAuth`, `message-status-sync.ts`, `deliver.ts`, `dependencies`, `broadcast-recipient-webhook.ts`, `isUniqueViolation`, `template-webhook.ts`, `notifications/page.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `broadcast-delivery-lease.ts`, `callback.ts`, `activity-feed.tsx`, `paged-query.ts`, `business-reaction.ts`, `broadcast-audience.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `auto-reply.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05589843061188503 - nodes in this community are weakly interconnected._
# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 737 files · ~573,524 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 11, .example 3, .toml 1)

## Summary
- 4654 nodes · 14164 edges · 214 communities (175 shown, 39 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6f32ca5a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- createClient
- contact-detail-view.tsx
- createClient
- translate.ts
- next
- broadcasts/[id]/page.tsx
- message-thread.tsx
- overview.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- Input
- automation-builder.tsx
- interactive-builder.tsx
- translate-request.ts
- encoderWorker.min.js
- meta-api.ts
- roles.ts
- builder
- upload-media.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- flows/meta-send.ts
- account.ts
- types/index.ts
- icu-safety.test.ts
- send-message.ts
- contacts.ts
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
- contact-detail-view.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- contacts/route.ts
- bar-chart.tsx
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- inbox-filters.ts
- broadcast-status.ts
- custom-business.ts
- ai-usage.tsx
- welcome-message-settings.tsx
- env
- peek-result.ts
- lead-sources-settings.tsx
- auto-reply.ts
- mode.ts
- template-status.ts
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- Step2SelectAudience
- use-broadcast-sending.ts
- blob-cache.ts
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- knowledge/route.ts
- message-bubble.tsx
- isValidUpiId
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
- dashboard/page.tsx
- cn
- usage/route.ts
- kpi-tile.tsx
- events.ts
- callback.ts
- optimistic-messages.ts
- activity-feed.tsx
- template-validators.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- dashboard-shell.tsx
- TemplateManager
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
- messages.test.ts
- flows/engine.test.ts
- trigger-meta.ts
- template-components.ts
- WACRM — Real WhatsApp Go-Live Checklist
- send/route.ts
- PipelineSettings
- resolve-import-tags.ts
- template-send-builder.ts
- Product
- broadcast-audience.test.ts
- run-integrity.test.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- integrations/page.tsx
- Message
- sidebar.tsx
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- campaigns-card.tsx
- use-unread-notifications.ts
- meta-send.test.ts
- dispatch.test.ts
- tag-events.ts
- automations/new/page.tsx
- executeStepsFrom
- safety.ts
- tagsTable
- template-header-handle.ts
- notifications
- layout.ts
- wa-identity.ts
- AccountRole
- contactSearchFilter
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- eslint.config.mjs
- contact_links
- proxy-response-headers.ts
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- icon.tsx
- context-menu.ts
- filename.ts
- vitest
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- Step2SelectAudience
- contacts.ts
- next
- ListEditor
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- ref_node_crypto
- send-message.test.ts
- postcss.config.mjs
- vercel.json
- fromServerSteps
- next.config.ts
- custom-value-writes.ts
- page-bounds.ts
- account.test.ts
- builder
- builder
- recharts
- toApiSteps

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 177 edges
3. `Button()` - 150 edges
4. `react` - 145 edges
5. `createClient()` - 142 edges
6. `next-intl` - 136 edges
7. `lucide-react` - 127 edges
8. `next` - 127 edges
9. `useAuth()` - 108 edges
10. `Input()` - 104 edges

## Surprising Connections (you probably didn't know these)
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `toggleBlock()` --calls--> `createClient()`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/lib/supabase/client.ts

## Import Cycles
- None detected.

## Communities (214 total, 39 thin omitted)

### Community 0 - "createClient"
Cohesion: 0.04
Nodes (131): sonner, AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER (+123 more)

### Community 1 - "contact-detail-view.tsx"
Cohesion: 0.07
Nodes (62): FlowEditorPage(), EntryPicker(), FlowBuilder(), KeywordsInput(), NodeCard(), NodeConfigWithAdvanced(), TriggerPanel(), ADD_NODE_TYPES (+54 more)

### Community 2 - "createClient"
Cohesion: 0.07
Nodes (41): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft() (+33 more)

### Community 3 - "translate.ts"
Cohesion: 0.06
Nodes (65): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+57 more)

### Community 4 - "next"
Cohesion: 0.06
Nodes (74): RFC-6585, DELETE(), t, GET(), POST(), t, DELETE(), t (+66 more)

### Community 5 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (34): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+26 more)

### Community 6 - "message-thread.tsx"
Cohesion: 0.06
Nodes (51): date-fns, react-dom, AutomationCard(), ContactsPage(), handleBulkTag(), handleExportCsv(), ContactWithTags, toggleTag() (+43 more)

### Community 7 - "overview.ts"
Cohesion: 0.09
Nodes (28): ReplyQueueCard(), WAIT_CLASS, DashboardSummaryStats, DEFAULT_OVERVIEW_RANGE, DurationParts, FailedMessage, isOverviewRange(), LatestBroadcast (+20 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (45): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+37 more)

### Community 10 - "Input"
Cohesion: 0.04
Nodes (104): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+96 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.13
Nodes (26): ADDABLE_STEPS, AddButton(), AgentSelect(), ApiStep, asInteractive(), AutomationResources, BranchColumn(), ConditionBranches() (+18 more)

### Community 12 - "interactive-builder.tsx"
Cohesion: 0.14
Nodes (15): blankConfig(), blankButtonsPayload(), blankListPayload(), ButtonsEditor(), add(), Field(), InteractiveBuilder(), switchKind() (+7 more)

### Community 13 - "translate-request.ts"
Cohesion: 0.11
Nodes (17): GET(), t, AppLocale, isAppLocale(), LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES (+9 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.06
Nodes (47): attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+39 more)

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
Nodes (27): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), handleReaction() (+19 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.12
Nodes (31): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+23 more)

### Community 22 - "flows/meta-send.ts"
Cohesion: 0.14
Nodes (30): InteractiveBuilderProps, engineSendInteractive(), engineSendTemplate(), SendInput, SendInteractiveArgs, SendTemplateArgs, SendTextArgs, sendViaMeta() (+22 more)

### Community 23 - "account.ts"
Cohesion: 0.11
Nodes (22): GET(), ProfileRow, t, GET(), POST(), t, POST(), CACHE_HEADERS (+14 more)

### Community 24 - "types/index.ts"
Cohesion: 0.07
Nodes (39): DraftState, AwaitingReplyInput, ExecuteArgs, PendingRow, REPLY_WAIT_MS, ResumePoint, ScopeOutcome, Account (+31 more)

### Community 25 - "icu-safety.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "send-message.ts"
Cohesion: 0.11
Nodes (26): Step1Props, TemplatePickerProps, TemplateFormData, isLegacyFormat(), MEDIA_KINDS, SendMessageResult, sendMessageToConversation(), VALID_MESSAGE_TYPES (+18 more)

### Community 27 - "contacts.ts"
Cohesion: 0.15
Nodes (22): checkDuplicate(), handleSubmit(), handleImport(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), isUniqueViolation() (+14 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.13
Nodes (29): dynamic, GET(), POST(), GET(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange() (+21 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+22 more)

### Community 31 - "supabaseAdmin"
Cohesion: 0.07
Nodes (47): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+39 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, dispatchWebhookEvent(), EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure() (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.12
Nodes (19): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), maxDuration, h, stopBody, POST(), GET() (+11 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.16
Nodes (16): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+8 more)

### Community 36 - "api-context.ts"
Cohesion: 0.09
Nodes (29): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), API_SCOPES, ApiScope (+21 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "react"
Cohesion: 0.05
Nodes (60): lucide-react, next-intl, react, Tab, InvitePage(), referralCode(), NotificationsPage(), TYPE_ICON (+52 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (28): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+20 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.13
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "requireApiKey"
Cohesion: 0.17
Nodes (26): GET(), maxDuration, POST(), GET(), GET(), params, GET(), POST() (+18 more)

### Community 43 - "contact-detail-view.tsx"
Cohesion: 0.06
Nodes (48): ContactDetailView(), copyPhone(), saveDetails(), ContactDetailViewProps, NodeEditSheet(), TemplateSendValues, DealCard(), DealCardProps (+40 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.12
Nodes (29): BrowserNotificationsCard(), onToggle(), serverPermission(), subscribePermission(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS (+21 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "contacts/route.ts"
Cohesion: 0.10
Nodes (29): GET(), GET(), GET(), fakeSupabase(), mocks, ConversationItemProps, ApiConversation, ApiMessage (+21 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2 (+22 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.27
Nodes (12): NewAutomationPage(), NewAutomationPageInner(), set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE (+4 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.26
Nodes (12): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+4 more)

### Community 53 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (23): allowedPredecessors(), broadcastStatusConfig, getRecipientStatus(), isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+15 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "ai-usage.tsx"
Cohesion: 0.20
Nodes (16): AgentsPage(), AiPlayground(), handleKeyDown(), send(), EmptyState(), MessageVolumeCard(), Stat(), View (+8 more)

### Community 56 - "welcome-message-settings.tsx"
Cohesion: 0.19
Nodes (17): initialIndustry(), AutomationRow, demoIndustry(), WelcomeMessageSettings(), applyPreset(), decodeCustomDemoConfig(), industryForBusinessType(), LIBRARY_INDUSTRIES (+9 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.23
Nodes (11): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+3 more)

### Community 60 - "auto-reply.ts"
Cohesion: 0.09
Nodes (33): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+25 more)

### Community 61 - "mode.ts"
Cohesion: 0.21
Nodes (14): DELETE(), POST(), POST(), resetDemoDb(), seedCustomDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME (+6 more)

### Community 62 - "template-status.ts"
Cohesion: 0.40
Nodes (4): t, templateStatusConfig, TemplateStatusDisplay, MessageTemplateStatus

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.15
Nodes (16): deleteStepAt(), moveStepAt(), updateStep(), StepListProps, atPath(), childPath(), mapAtPath(), moveAt() (+8 more)

### Community 66 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (11): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, parseContactCsv(), ParseContactCsvResult (+3 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.10
Nodes (28): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+20 more)

### Community 68 - "blob-cache.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.09
Nodes (25): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply(), resumePendingExecution() (+17 more)

### Community 70 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 72 - "knowledge/route.ts"
Cohesion: 0.14
Nodes (16): describeError(), POST(), t, h, reindex(), GET(), POST(), t (+8 more)

### Community 73 - "message-bubble.tsx"
Cohesion: 0.20
Nodes (20): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+12 more)

### Community 74 - "isValidUpiId"
Cohesion: 0.62
Nodes (5): handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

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
Cohesion: 0.22
Nodes (11): PresenceMap, UsePresenceResult, formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, PresenceRow, PresenceStatus (+3 more)

### Community 81 - "package.json"
Cohesion: 0.09
Nodes (22): author, bugs, url, shadcn@^4.21.4, tailwind-merge@^3.7.0, tw-animate-css@^1.4.0, description, engines (+14 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 83 - "submit/route.ts"
Cohesion: 0.08
Nodes (30): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+22 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.21
Nodes (8): handleRemove(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus, fetchAiAccountStatus(), invalidateAiAccountStatus(), statusCache, LIVE, OFF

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

### Community 89 - "dashboard/page.tsx"
Cohesion: 0.14
Nodes (21): DashboardPage(), DashboardPageInner(), FreePlanBanner(), buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), NEW_ITEMS, OverviewHeader() (+13 more)

### Community 90 - "cn"
Cohesion: 0.04
Nodes (74): @base-ui/react, class-variance-authority, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow (+66 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "kpi-tile.tsx"
Cohesion: 0.18
Nodes (17): KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS, Sparkline(), useFormatDuration() (+9 more)

### Community 93 - "events.ts"
Cohesion: 0.52
Nodes (5): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS, WebhookEvent

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "optimistic-messages.ts"
Cohesion: 0.21
Nodes (16): InboxPage(), InboxPageInner(), parseInboxFilter(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp() (+8 more)

### Community 96 - "activity-feed.tsx"
Cohesion: 0.15
Nodes (13): ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize, relativeTime(), groupInboundMessages(), InboundMessageGroup (+5 more)

### Community 97 - "template-validators.ts"
Cohesion: 0.29
Nodes (17): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, TemplatePayload, baseValid (+9 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.19
Nodes (19): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), POST() (+11 more)

### Community 101 - "dashboard-shell.tsx"
Cohesion: 0.20
Nodes (12): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), getContrastingForeground(), isValidHex(), CRUMBS (+4 more)

### Community 102 - "TemplateManager"
Cohesion: 0.15
Nodes (10): TemplatesPage(), emptyButton(), TemplateManager(), addButton(), buildSubmitPayload(), changeButtonType(), fetchTemplates(), handleDemoStatusChange() (+2 more)

### Community 103 - "paged-query.ts"
Cohesion: 0.22
Nodes (11): fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages(), fetchPagesUpTo(), IN_CHUNK_SIZE (+3 more)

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
Cohesion: 0.23
Nodes (8): MessageBubbleProps, MessageReactions(), MessageReactionsProps, groupReactions(), ReactionGroup, NOW, reactionsDb(), MessageReaction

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
Cohesion: 0.18
Nodes (20): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter (+12 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.24
Nodes (9): BillingPage(), TABS, TERM_MONTHS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan, PlanId (+1 more)

### Community 116 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "trigger-meta.ts"
Cohesion: 0.12
Nodes (15): InteractiveReplyConfig(), KeywordMatchConfig(), TagSelect(), TriggerCard(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, isKnownTrigger() (+7 more)

### Community 119 - "template-components.ts"
Cohesion: 0.26
Nodes (10): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+2 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "PipelineSettings"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 123 - "resolve-import-tags.ts"
Cohesion: 0.24
Nodes (11): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+3 more)

### Community 124 - "template-send-builder.ts"
Cohesion: 0.14
Nodes (19): NewRecipient, collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection(), SendTemplateMessageArgs, buildBodyComponent() (+11 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "broadcast-audience.test.ts"
Cohesion: 0.32
Nodes (5): contacts(), Request, Row, tagRows(), uuid()

### Community 127 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "integrations/page.tsx"
Cohesion: 0.16
Nodes (11): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), BADGE, DOT, QUALITY_TONE (+3 more)

### Community 130 - "Message"
Cohesion: 0.13
Nodes (17): MediaLightboxProps, MessageActionsProps, RealtimeEvent, UseRealtimeOptions, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem (+9 more)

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

### Community 136 - "campaigns-card.tsx"
Cohesion: 0.18
Nodes (13): AttentionRow(), TileBody(), Tone, TONE_CLASS, CampaignsCard(), HealthRow(), STATUS_CLASS, STATUS_ICON (+5 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "tag-events.ts"
Cohesion: 0.23
Nodes (11): AutomationContext, matchesWholeWord(), runAutomationsForTrigger(), triggerMatches(), getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, addContactTagAndDispatch(), AddContactTagAndDispatchInput (+3 more)

### Community 141 - "automations/new/page.tsx"
Cohesion: 0.18
Nodes (16): expandFromSeeds(), SeedRow, uid(), BuilderInitial, BuilderStep, ServerStepNode, DispatchInput, AUTOMATION_TEMPLATES (+8 more)

### Community 142 - "executeStepsFrom"
Cohesion: 0.21
Nodes (13): appendResults(), evaluateCondition(), executeStepsFrom(), finalizeLog(), interpolate(), parkForReply(), resolveConversationId(), runStep() (+5 more)

### Community 143 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 144 - "tagsTable"
Cohesion: 0.22
Nodes (3): fakeTagsDb(), contactTagsTable(), tagsTable()

### Community 145 - "template-header-handle.ts"
Cohesion: 0.18
Nodes (11): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), ensureMediaHeaderHandle(), t (+3 more)

### Community 146 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 147 - "layout.ts"
Cohesion: 0.25
Nodes (7): @dagrejs/dagre@^3.1.3, @dagrejs/dagre, DEFAULTS, LayoutEdge, LayoutNode, LayoutOptions, LayoutPosition

### Community 148 - "wa-identity.ts"
Cohesion: 0.23
Nodes (11): cleanBsuid(), cleanUsername(), hasUsableIdentity(), isBusinessScopedUserId(), resolveInboundIdentity(), LEGACY_CONTACT, USERNAME_ONLY_CONTACT, WaContactPayload (+3 more)

### Community 149 - "AccountRole"
Cohesion: 0.17
Nodes (11): RequireRoleProps, Member, AuthContextValue, Profile, fetchAccountMembers(), memberLabel(), AccountContext, AccountRole (+3 more)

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

### Community 156 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.15
Nodes (7): getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), createDemoClientFromTransport(), DemoTransport, RealtimeListener, Transport

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 162 - "context-menu.ts"
Cohesion: 0.50
Nodes (3): handleContextMenu(), ContextMenuOrigin, shouldOpenTouchToolbar()

### Community 163 - "filename.ts"
Cohesion: 0.26
Nodes (14): clickAnchor(), downloadMediaMessage(), openInNewTab(), t, basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp() (+6 more)

### Community 164 - "vitest"
Cohesion: 0.12
Nodes (9): vitest, CONTACT_PICKER_LIMIT, withSelectedContact(), AssignmentResult, resolveAssignmentResult(), parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN (+1 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "Step2SelectAudience"
Cohesion: 0.22
Nodes (5): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), countOptedOutContacts()

### Community 170 - "contacts.ts"
Cohesion: 0.14
Nodes (19): PATCH(), POST(), mocks, fakeSupabase(), mocks, addContactTags(), ApiContact, CONTACT_SELECT (+11 more)

### Community 171 - "next"
Cohesion: 0.08
Nodes (34): next, @supabase/ssr, @supabase/supabase-js, POST(), t, DELETE(), GET(), isValidFallbackPolicy() (+26 more)

### Community 172 - "ListEditor"
Cohesion: 0.31
Nodes (5): ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 177 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 178 - "send-message.test.ts"
Cohesion: 0.29
Nodes (6): applyPendingMessageStatuses, CapturedWrites, expectSendError(), noDb(), sendTemplateMessage, TEMPLATE_ROW

### Community 203 - "fromServerSteps"
Cohesion: 0.33
Nodes (7): EditAutomationPage(), load(), addStepAt(), cid(), fromServerSteps(), newStepId(), insertAt()

### Community 204 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

### Community 205 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 206 - "page-bounds.ts"
Cohesion: 0.67
Nodes (4): lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 207 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-6585`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1546 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `contact-detail-view.tsx`, `translate.ts`, `next`, `broadcasts/[id]/page.tsx`, `message-thread.tsx`, `overview.ts`, `whatsapp/config/route.ts`, `meta-api.ts`, `roles.ts`, `upload-media.ts`, `webhook/route.ts`, `account.ts`, `icu-safety.test.ts`, `send-message.ts`, `contacts.ts`, `broadcast-core.ts`, `supabaseAdmin`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `react`, `requireApiKey`, `contact-detail-view.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `contacts/route.ts`, `automations/new/page.tsx`, `inbox-filters.ts`, `broadcast-status.ts`, `custom-business.ts`, `welcome-message-settings.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `auto-reply.ts`, `webhook/route.test.ts`, `builder-tree.test.ts`, `Step2SelectAudience`, `use-broadcast-sending.ts`, `blob-cache.ts`, `automations/engine.test.ts`, `interactive.ts`, `knowledge/route.ts`, `message-bubble.tsx`, `isValidUpiId`, `template-webhook.ts`, `presence.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `usage/route.ts`, `events.ts`, `callback.ts`, `optimistic-messages.ts`, `activity-feed.tsx`, `template-validators.ts`, `invitations/route.ts`, `paged-query.ts`, `business-reaction.ts`, `flows/[id]/route.test.ts`, `messages.test.ts`, `flows/engine.test.ts`, `template-components.ts`, `send/route.ts`, `PipelineSettings`, `resolve-import-tags.ts`, `template-send-builder.ts`, `broadcast-audience.test.ts`, `run-integrity.test.ts`, `Message`, `sidebar.tsx`, `use-unread-notifications.ts`, `meta-send.test.ts`, `dispatch.test.ts`, `tag-events.ts`, `safety.ts`, `template-header-handle.ts`, `wa-identity.ts`, `contactSearchFilter`, `proxy-response-headers.ts`, `error-screen.tsx`, `context-menu.ts`, `filename.ts`, `contacts.ts`, `ref_node_crypto`, `send-message.test.ts`, `next.config.ts`, `custom-value-writes.ts`, `page-bounds.ts`, `account.test.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-6585` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.03758611187655001 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `createClient`, `contact-detail-view.tsx`, `createClient`, `translate.ts`, `next`, `broadcasts/[id]/page.tsx`, `integrations/page.tsx`, `overview.ts`, `campaigns-card.tsx`, `whatsapp/config/route.ts`, `Input`, `automation-builder.tsx`, `message-thread.tsx`, `translate-request.ts`, `automations/new/page.tsx`, `webhook/route.ts`, `sidebar.tsx`, `account.ts`, `icu-safety.test.ts`, `db.ts`, `broadcast-core.ts`, `supabaseAdmin`, `icon.tsx`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `react`, `use-theme.tsx`, `requireApiKey`, `contact-detail-view.tsx`, `browser-notify.ts`, `dependencies`, `auto-reply.ts`, `mode.ts`, `automations/engine.test.ts`, `knowledge/route.ts`, `next.config.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `dashboard/page.tsx`, `cn`, `usage/route.ts`, `optimistic-messages.ts`, `activity-feed.tsx`, `invitations/route.ts`, `dashboard-shell.tsx`, `billing/page.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `contact-detail-view.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0715950715950716 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `next` to `createClient`, `Message`, `translate.ts`, `next`, `overview.ts`, `whatsapp/config/route.ts`, `tag-events.ts`, `webhook/route.ts`, `account.ts`, `send-message.ts`, `contacts.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `tags/route.ts`, `api-context.ts`, `react`, `contacts.ts`, `message-status-sync.ts`, `dependencies`, `send-message.test.ts`, `broadcast-status.ts`, `auto-reply.ts`, `use-broadcast-sending.ts`, `knowledge/route.ts`, `template-webhook.ts`, `presence.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `callback.ts`, `activity-feed.tsx`, `invitations/route.ts`, `paged-query.ts`, `business-reaction.ts`, `broadcast-audience.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.0700354609929078 - nodes in this community are weakly interconnected._
# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 727 files · ~569,250 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 11, .example 3, .toml 1)

## Summary
- 4625 nodes · 14104 edges · 203 communities (165 shown, 38 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eadcb9ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- createClient
- contact-detail-view.tsx
- Button
- translate.ts
- next
- cn
- message-thread.tsx
- dashboard/page.tsx
- mcp-server/package.json
- whatsapp/config/route.ts
- Card
- automation-builder.tsx
- Input
- translate-request.ts
- encoderWorker.min.js
- meta-api.ts
- use-auth.tsx
- rate-limit.ts
- upload-media.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- flows/meta-send.ts
- vitest
- types/index.ts
- messages.test.ts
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
- settings/page.tsx
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- kpi-tile.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- contacts/route.ts
- bar-chart.tsx
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- Conversation
- broadcast-status.ts
- custom-business.ts
- ai-usage.tsx
- welcome-message-settings.tsx
- env
- peek-result.ts
- lead-sources-settings.tsx
- ai/config/route.ts
- mode.ts
- template-manager.tsx
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- Step2SelectAudience
- use-broadcast-sending.ts
- blob-cache.ts
- automations/engine.test.ts
- interactive.ts
- DemoQueryBuilder
- media-lightbox.tsx
- message-bubble.tsx
- business-settings.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- presence.ts
- package.json
- flows/cron/route.ts
- submit/route.ts
- AiConfig
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- automations/cron/route.ts
- whatsapp-config.tsx
- usage/route.ts
- quick-replies/[id]/route.ts
- webhooks/route.ts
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
- header-status-pills.tsx
- flows/engine.test.ts
- broadcast-delivery-lease.ts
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
- isDemoModeServer
- use-unread-notifications.ts
- meta-send.test.ts
- dispatch.test.ts
- template-message-view.ts
- AutomationTriggerType
- account-access-alert.tsx
- safety.ts
- tagsTable
- template-header-handle.test.ts
- notifications
- layout.ts
- DemoBanner
- scopes.ts
- contactSearchFilter
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- eslint.config.mjs
- contact_links
- builder
- ai-thread-banner.tsx
- DemoTransport
- 065_referrals.sql
- pull_request_template.md
- icon.tsx
- context-menu.ts
- download.ts
- reply-target.ts
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- repository
- route.post.test.ts
- (auth)/layout.tsx
- join/layout.tsx
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- linkifyjs@^4.4.0
- tw-animate-css@^1.4.0
- postcss.config.mjs
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 174 edges
3. `Button()` - 150 edges
4. `react` - 144 edges
5. `createClient()` - 142 edges
6. `next-intl` - 136 edges
7. `lucide-react` - 127 edges
8. `next` - 127 edges
9. `useAuth()` - 108 edges
10. `Input()` - 104 edges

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

## Communities (203 total, 38 thin omitted)

### Community 0 - "createClient"
Cohesion: 0.04
Nodes (96): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), BillingPage(), handleDelete(), NewBroadcastPage() (+88 more)

### Community 1 - "contact-detail-view.tsx"
Cohesion: 0.04
Nodes (84): FlowEditorPage(), ContactDetailView(), copyPhone(), ContactDetailViewProps, NodeCard(), ADD_NODE_TYPES, FlowCanvas(), FlowCanvasInner() (+76 more)

### Community 2 - "Button"
Cohesion: 0.05
Nodes (68): @base-ui/react, lucide-react, next-intl, react, sonner, AutomationLogsPage(), load(), StatusBadge() (+60 more)

### Community 3 - "translate.ts"
Cohesion: 0.06
Nodes (66): POST(), t, POST(), t, supabaseAdmin(), DispatchArgs, dispatchInboundToAiReply(), hasNewerInbound() (+58 more)

### Community 4 - "next"
Cohesion: 0.07
Nodes (72): next, DELETE(), t, GET(), POST(), t, DELETE(), t (+64 more)

### Community 5 - "cn"
Cohesion: 0.05
Nodes (67): RFC-4180, BroadcastDetailPage(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES, StatCard() (+59 more)

### Community 6 - "message-thread.tsx"
Cohesion: 0.06
Nodes (72): AutomationCard(), ContactWithTags, PipelinesPage(), AddButton(), toggleTag(), AddNodeButton(), CanvasAddNodeButton(), ContactSidebar() (+64 more)

### Community 7 - "dashboard/page.tsx"
Cohesion: 0.06
Nodes (71): DashboardPage(), DashboardPageInner(), FreePlanBanner(), AttentionRow(), TileBody(), Tone, TONE_CLASS, CampaignsCard() (+63 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.06
Nodes (50): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+42 more)

### Community 10 - "Card"
Cohesion: 0.10
Nodes (41): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+33 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.05
Nodes (58): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), save(), AutomationResources, blankConfig(), BranchColumn() (+50 more)

### Community 12 - "Input"
Cohesion: 0.07
Nodes (48): ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT, Step3Personalize() (+40 more)

### Community 13 - "translate-request.ts"
Cohesion: 0.06
Nodes (48): POST(), t, h, setStatus(), DELETE(), GET(), isValidFallbackPolicy(), PUT() (+40 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (47): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+39 more)

### Community 16 - "use-auth.tsx"
Cohesion: 0.07
Nodes (39): ProjectsPage(), RolePage(), RequireRole(), RequireRoleProps, LockedFeatureCard(), PRESENCE_DOT_CLASS, PresenceDot(), EDITABLE_ROLES (+31 more)

### Community 17 - "rate-limit.ts"
Cohesion: 0.05
Nodes (37): RFC-6585, h, reindex(), h, trigger(), makeSupabaseMock(), builder(), meta (+29 more)

### Community 18 - "upload-media.ts"
Cohesion: 0.08
Nodes (37): handleLogoUpload(), handleHeaderMediaFile(), basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename() (+29 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.09
Nodes (38): @supabase/supabase-js, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+30 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.12
Nodes (31): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+23 more)

### Community 22 - "flows/meta-send.ts"
Cohesion: 0.11
Nodes (39): BroadcastResult, POST(), t, runStep(), engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput (+31 more)

### Community 23 - "vitest"
Cohesion: 0.06
Nodes (23): nextConfig, SECURITY_HEADERS, withNextIntl, vitest, CACHE_HEADERS, EMPTY, GET(), reply() (+15 more)

### Community 24 - "types/index.ts"
Cohesion: 0.07
Nodes (43): appendResults(), AwaitingReplyInput, evaluateCondition(), ExecuteArgs, executeStepsFrom(), finalizeLog(), interpolate(), parkForReply() (+35 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.06
Nodes (31): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), Catalogue, IcuParseError, icuSignature() (+23 more)

### Community 26 - "send-message.ts"
Cohesion: 0.09
Nodes (31): Step1Props, TemplatePickerProps, MEDIA_KINDS, SendMessageParams, SendMessageResult, sendMessageToConversation(), applyPendingMessageStatuses, CapturedWrites (+23 more)

### Community 27 - "contacts.ts"
Cohesion: 0.10
Nodes (30): checkDuplicate(), handleSubmit(), handleImport(), addContactTags(), ApiContact, CONTACT_SELECT, ContactError, ContactInput (+22 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.11
Nodes (33): POST(), DEMO_AI_COOKIE, hydrateDemoAiConfig(), Row, applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange() (+25 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.08
Nodes (27): POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, CreateBroadcastParams, CreatedBroadcastPlan, finalizeBroadcastStatus() (+19 more)

### Community 31 - "supabaseAdmin"
Cohesion: 0.12
Nodes (28): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+20 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (23): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+15 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.10
Nodes (24): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), h, stopBody, POST(), POST(), WhatsAppMessage (+16 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (23): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+15 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "settings/page.tsx"
Cohesion: 0.12
Nodes (23): SettingsPage(), SettingsPageInner(), ApiKeysSettings(), fmtDate(), keyStatus(), AppearancePanel(), ModeCard(), ThemeCard() (+15 more)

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
Cohesion: 0.22
Nodes (21): GET(), maxDuration, POST(), GET(), PATCH(), POST(), GET(), params (+13 more)

### Community 43 - "kpi-tile.tsx"
Cohesion: 0.14
Nodes (24): DeltaBadge(), KpiTile(), TONE_CLASS, DealCard(), DealCardProps, formatDate(), initials(), useNow() (+16 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.14
Nodes (26): onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_CHANGE_EVENT, BROWSER_NOTIFY_STORAGE_KEY, BrowserNotifyPermission (+18 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "contacts/route.ts"
Cohesion: 0.14
Nodes (21): GET(), fakeSupabase(), mocks, GET(), GET(), fakeSupabase(), mocks, serializeContact() (+13 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.16
Nodes (29): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+21 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2 (+21 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.14
Nodes (24): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+16 more)

### Community 52 - "Conversation"
Cohesion: 0.11
Nodes (21): ConversationItemProps, ConversationListProps, RealtimeEvent, UseRealtimeOptions, ApiConversation, ApiMessage, serializeConversation(), serializeMessage() (+13 more)

### Community 53 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (23): allowedPredecessors(), broadcastStatusConfig, getRecipientStatus(), isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+15 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (24): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+16 more)

### Community 55 - "ai-usage.tsx"
Cohesion: 0.15
Nodes (21): AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), AiUsageCard(), Stat(), UsageResponse (+13 more)

### Community 56 - "welcome-message-settings.tsx"
Cohesion: 0.17
Nodes (20): initialIndustry(), PhoneCard(), renderBody(), TemplateGallery(), AutomationRow, demoIndustry(), WelcomeMessageSettings(), applyPreset() (+12 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.10
Nodes (18): saveCustomFields(), isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS (+10 more)

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.14
Nodes (22): fetchLeadSources(), LeadSourcesSettings(), addSource(), copyLink(), refresh(), removeSource(), LoadResult, QrBlock() (+14 more)

### Community 60 - "ai/config/route.ts"
Cohesion: 0.16
Nodes (19): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+11 more)

### Community 61 - "mode.ts"
Cohesion: 0.19
Nodes (15): POST(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME, DEMO_OWNER_ID, DEMO_USER_COOKIE_NAME, encodeCustomDemoConfig() (+7 more)

### Community 62 - "template-manager.tsx"
Cohesion: 0.11
Nodes (21): CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyForm, HEADER_FORMATS, HeaderFormat, STATUS_GROUPS, StatusFilter (+13 more)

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

### Community 68 - "blob-cache.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.11
Nodes (16): executeAutomation(), matchesWholeWord(), runAutomationsForTrigger(), STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h (+8 more)

### Community 70 - "interactive.ts"
Cohesion: 0.15
Nodes (20): nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation(), validateTriggerForActivation(), ValidationIssue, walk() (+12 more)

### Community 72 - "media-lightbox.tsx"
Cohesion: 0.15
Nodes (18): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+10 more)

### Community 73 - "message-bubble.tsx"
Cohesion: 0.21
Nodes (19): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+11 more)

### Community 74 - "business-settings.tsx"
Cohesion: 0.17
Nodes (18): BusinessSettings(), handleExportContacts(), handleExportConversations(), handleSave(), COLOR_PRESETS, csvCell(), downloadCsv(), TIMEZONE_OPTIONS (+10 more)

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
Cohesion: 0.16
Nodes (11): themeState, Translate, notificationText(), formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel() (+3 more)

### Community 81 - "package.json"
Cohesion: 0.09
Nodes (21): author, bugs, url, linkify-react@^4.4.0, react-dom@19.2.4, shadcn@^4.21.4, @xyflow/react@^12.12.0, description (+13 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.15
Nodes (15): GET(), call(), h, TimedOutRunRow, decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF (+7 more)

### Community 83 - "submit/route.ts"
Cohesion: 0.13
Nodes (16): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+8 more)

### Community 84 - "AiConfig"
Cohesion: 0.13
Nodes (15): AiConfig(), buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave(), handleTest(), keyPayload(), fetchAccountMembers() (+7 more)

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

### Community 89 - "automations/cron/route.ts"
Cohesion: 0.16
Nodes (16): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply(), resumePendingExecution() (+8 more)

### Community 90 - "whatsapp-config.tsx"
Cohesion: 0.14
Nodes (11): ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig(), Accordion(), AccordionContent() (+3 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "quick-replies/[id]/route.ts"
Cohesion: 0.18
Nodes (13): DELETE(), notFound(), PATCH(), t, h, QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch() (+5 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (14): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+6 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "optimistic-messages.ts"
Cohesion: 0.21
Nodes (15): InboxPage(), InboxPageInner(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp(), isTempMessage() (+7 more)

### Community 96 - "activity-feed.tsx"
Cohesion: 0.15
Nodes (13): ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize, relativeTime(), groupInboundMessages(), InboundMessageGroup (+5 more)

### Community 97 - "template-validators.ts"
Cohesion: 0.30
Nodes (17): collectVariableSlots(), assertBodyContiguous(), countButtonsByType(), extractTemplateVariables(), extractVariableIndices(), HeaderValidationResult, isNamedVariable(), t (+9 more)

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
Cohesion: 0.15
Nodes (10): DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from(), FakeTables, Filter (+2 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.20
Nodes (11): TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan (+3 more)

### Community 116 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.15
Nodes (11): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, dispatch(), FLOW, h (+3 more)

### Community 118 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 119 - "template-components.ts"
Cohesion: 0.22
Nodes (12): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+4 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "PipelineSettings"
Cohesion: 0.24
Nodes (6): PipelineSettings(), handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 123 - "resolve-import-tags.ts"
Cohesion: 0.24
Nodes (11): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+3 more)

### Community 124 - "template-send-builder.ts"
Cohesion: 0.28
Nodes (9): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+1 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 127 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 130 - "Message"
Cohesion: 0.27
Nodes (8): MediaLightboxProps, MessageActionsProps, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem, MediaGalleryKind, Message

### Community 131 - "sidebar.tsx"
Cohesion: 0.27
Nodes (9): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+1 more)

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

### Community 136 - "isDemoModeServer"
Cohesion: 0.29
Nodes (8): DELETE(), dynamic, GET(), POST(), GET(), getDemoEvents(), resetDemoDb(), isDemoModeServer()

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "template-message-view.ts"
Cohesion: 0.31
Nodes (7): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), IMAGE_TEMPLATE

### Community 141 - "AutomationTriggerType"
Cohesion: 0.31
Nodes (8): EditAutomationPage(), load(), BuilderInitial, cid(), fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 142 - "account-access-alert.tsx"
Cohesion: 0.47
Nodes (6): AccountAccessAlert(), Alert(), AlertAction(), AlertDescription(), AlertTitle(), alertVariants

### Community 143 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 144 - "tagsTable"
Cohesion: 0.22
Nodes (3): fakeTagsDb(), contactTagsTable(), tagsTable()

### Community 145 - "template-header-handle.test.ts"
Cohesion: 0.25
Nodes (4): calls, uploadResumableMedia(), RFC-1918, uploadedAs()

### Community 146 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 147 - "layout.ts"
Cohesion: 0.25
Nodes (7): @dagrejs/dagre@^3.1.3, @dagrejs/dagre, DEFAULTS, LayoutEdge, LayoutNode, LayoutOptions, LayoutPosition

### Community 148 - "DemoBanner"
Cohesion: 0.29
Nodes (7): DemoBanner(), handleClearDemoAndConnect(), handleSwitchRole(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), createDemoBrowserClient(), createDemoClientFromTransport()

### Community 149 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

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

### Community 156 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 157 - "ai-thread-banner.tsx"
Cohesion: 0.53
Nodes (5): AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton(), fetchAiAccountStatus()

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

### Community 163 - "download.ts"
Cohesion: 0.80
Nodes (4): clickAnchor(), downloadMediaMessage(), openInNewTab(), t

### Community 164 - "reply-target.ts"
Cohesion: 0.50
Nodes (3): parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6585`, `RFC-1918`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1540 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `contact-detail-view.tsx`, `translate.ts`, `message-thread.tsx`, `dashboard/page.tsx`, `whatsapp/config/route.ts`, `translate-request.ts`, `meta-api.ts`, `use-auth.tsx`, `rate-limit.ts`, `upload-media.ts`, `webhook/route.ts`, `flows/meta-send.ts`, `messages.test.ts`, `send-message.ts`, `contacts.ts`, `broadcast-core.ts`, `supabaseAdmin`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `requireApiKey`, `browser-notify.ts`, `message-status-sync.ts`, `contacts/route.ts`, `automations/new/page.tsx`, `Conversation`, `broadcast-status.ts`, `custom-business.ts`, `welcome-message-settings.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `ai/config/route.ts`, `webhook/route.test.ts`, `builder-tree.test.ts`, `Step2SelectAudience`, `use-broadcast-sending.ts`, `blob-cache.ts`, `automations/engine.test.ts`, `interactive.ts`, `message-bubble.tsx`, `business-settings.tsx`, `template-webhook.ts`, `presence.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `AiConfig`, `flows/validate.ts`, `devDependencies`, `automations/cron/route.ts`, `usage/route.ts`, `quick-replies/[id]/route.ts`, `webhooks/route.ts`, `callback.ts`, `optimistic-messages.ts`, `activity-feed.tsx`, `template-validators.ts`, `invitations/route.ts`, `paged-query.ts`, `business-reaction.ts`, `flows/[id]/route.test.ts`, `header-status-pills.tsx`, `flows/engine.test.ts`, `broadcast-delivery-lease.ts`, `template-components.ts`, `send/route.ts`, `PipelineSettings`, `resolve-import-tags.ts`, `template-send-builder.ts`, `broadcast-audience.test.ts`, `run-integrity.test.ts`, `Message`, `use-unread-notifications.ts`, `meta-send.test.ts`, `dispatch.test.ts`, `template-message-view.ts`, `safety.ts`, `template-header-handle.test.ts`, `scopes.ts`, `contactSearchFilter`, `context-menu.ts`, `reply-target.ts`, `route.post.test.ts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6585` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `createClient`, `contact-detail-view.tsx`, `Button`, `translate.ts`, `integrations/page.tsx`, `cn`, `message-thread.tsx`, `dashboard/page.tsx`, `isDemoModeServer`, `whatsapp/config/route.ts`, `Card`, `automation-builder.tsx`, `sidebar.tsx`, `translate-request.ts`, `AutomationTriggerType`, `use-auth.tsx`, `rate-limit.ts`, `webhook/route.ts`, `flows/meta-send.ts`, `vitest`, `messages.test.ts`, `db.ts`, `supabaseAdmin`, `icon.tsx`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `settings/page.tsx`, `use-theme.tsx`, `requireApiKey`, `(auth)/layout.tsx`, `join/layout.tsx`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `ai/config/route.ts`, `mode.ts`, `media-lightbox.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `automations/cron/route.ts`, `usage/route.ts`, `quick-replies/[id]/route.ts`, `activity-feed.tsx`, `invitations/route.ts`, `dashboard-shell.tsx`, `billing/page.tsx`, `header-status-pills.tsx`, `send/route.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `contact-detail-view.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04124525916561315 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `webhook/route.ts` to `Button`, `translate.ts`, `next`, `dashboard/page.tsx`, `whatsapp/config/route.ts`, `translate-request.ts`, `use-auth.tsx`, `flows/meta-send.ts`, `vitest`, `send-message.ts`, `contacts.ts`, `db.ts`, `broadcast-core.ts`, `supabaseAdmin`, `ssrf.ts`, `tags/route.ts`, `api-context.ts`, `message-status-sync.ts`, `dependencies`, `Conversation`, `broadcast-status.ts`, `mode.ts`, `template-webhook.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `callback.ts`, `activity-feed.tsx`, `paged-query.ts`, `business-reaction.ts`, `broadcast-audience.ts`, `broadcast-delivery-lease.ts`, `resolve-import-tags.ts`, `broadcast-audience.test.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05181787291879035 - nodes in this community are weakly interconnected._
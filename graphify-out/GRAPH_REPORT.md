# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 767 files · ~598,575 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4868 nodes · 14888 edges · 214 communities (170 shown, 44 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9898b98c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- Step2SelectAudience
- send-message.ts
- getT
- next
- @supabase/supabase-js
- createClient
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- flow-builder.tsx
- automation-builder.tsx
- broadcast-status.ts
- create.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- builder
- @supabase/supabase-js
- Changelog
- webhook/route.ts
- public.redeem_invitation
- flows/types.ts
- messages.test.ts
- account-access-alert.tsx
- messages.test.ts
- broadcasts/[id]/page.tsx
- template-manager.tsx
- Endpoints
- query/route.ts
- broadcast-core.ts
- server-mode.ts
- flows/engine.ts
- deliver.ts
- whatsapp/route.ts
- tag-events.ts
- api-context.ts
- 001_initial_schema.sql
- Button
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- contact-detail-view.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- overview.ts
- dependencies
- resolve-import-tags.ts
- inbox-filters.ts
- pdf.ts
- custom-business.ts
- wa-identity.ts
- template-validators.ts
- env
- peek-result.ts
- lead-source.ts
- broadcasts/page.tsx
- automations/new/page.tsx
- InteractiveBuilder
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- message-bubble.tsx
- use-broadcast-sending.ts
- download.ts
- automations/engine.test.ts
- types/index.ts
- DemoQueryBuilder
- getCurrentAccount
- interactive.ts
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- quick-replies/[id]/route.ts
- createInvoice
- overview-header.tsx
- attention-row.tsx
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- package.json
- cn
- MessageTemplate
- usage/route.ts
- flows/cron/route.ts
- webhooks/route.ts
- callback.ts
- message-thread.tsx
- health/route.ts
- templates/[id]/route.ts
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
- header-status-pills.tsx
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- presence.ts
- knowledge/[id]/route.ts
- message-composer.tsx
- ssrf.ts
- WACRM — Real WhatsApp Go-Live Checklist
- business-reaction.ts
- run-integrity.test.ts
- Step2SelectAudience
- Message
- Product
- decrypt
- isDemoModeServer
- WACRM — WhatsApp Business CRM for Indian SMBs
- ref_node_crypto
- proxy-response-headers.ts
- roles.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- template-header-handle.test.ts
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- morning-cockpit.tsx
- DemoTransport
- icon.tsx
- submit/route.ts
- business-reaction.ts
- linkify-text.test.ts
- vitest
- dashboard/page.tsx
- download.ts
- sync/route.ts
- builder
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- builder
- contact_links
- festive-templates.ts
- error-screen.tsx
- db.ts
- 065_referrals.sql
- pull_request_template.md
- transcribe.ts
- translate-request.ts
- upload-media.ts
- (auth)/layout.tsx
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- join/layout.tsx
- contacts.ts
- tags/route.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- filename.ts
- postcss.config.mjs
- vercel.json
- create.test.ts
- layout.ts
- contactSearchFilter
- meta-send.test.ts
- template-message-view.ts
- notifications
- words.ts
- repository
- message_templates_account_name_language_key

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 188 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 147 edges
6. `next-intl` - 140 edges
7. `lucide-react` - 130 edges
8. `next` - 129 edges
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
- `fetchFields()` --calls--> `createClient()`  [EXTRACTED]
  src/components/broadcasts/step2-select-audience.tsx → src/lib/supabase/client.ts

## Import Cycles
- None detected.

## Communities (214 total, 44 thin omitted)

### Community 0 - "Button"
Cohesion: 0.05
Nodes (108): lucide-react, next-intl, react, sonner, FESTIVE_TEMPLATE_CREATED_AT, steps, PAGE_SIZE_OPTIONS, FlowRow (+100 more)

### Community 1 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (6): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), countOptedOutContacts()

### Community 2 - "send-message.ts"
Cohesion: 0.08
Nodes (32): POST(), mocks, MessageComposerProps, InteractiveBuilderProps, SendInteractiveArgs, isUniqueViolation(), InteractiveMessagePayload, findOrCreateConversationRow() (+24 more)

### Community 3 - "getT"
Cohesion: 0.07
Nodes (57): POST(), t, h, post(), AI_PROVIDER_DEFAULT_MODEL, aiRequestTimeoutMs(), HANDOFF_SENTINEL, MAX_OUTPUT_TOKENS (+49 more)

### Community 4 - "next"
Cohesion: 0.07
Nodes (73): RFC-6585, next, DELETE(), t, GET(), POST(), t, DELETE() (+65 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.13
Nodes (21): DELETE(), GET(), PATCH(), t, chain(), h, params, BuilderStepInput (+13 more)

### Community 6 - "createClient"
Cohesion: 0.05
Nodes (66): AutomationLogsPage(), load(), StatusBadge(), StepRow(), NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), InvitePage() (+58 more)

### Community 7 - "types/index.ts"
Cohesion: 0.12
Nodes (41): GET(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), executeAutomation(), executeStepsFrom() (+33 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.08
Nodes (40): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+32 more)

### Community 10 - "flow-builder.tsx"
Cohesion: 0.05
Nodes (69): FlowEditorPage(), AiUsageCard(), Stat(), UsageResponse, WINDOWS, ConditionEditor(), contactFields, isMediaHeaderType() (+61 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.05
Nodes (55): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), AutomationBuilder(), save(), AutomationResources, blankConfig() (+47 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.20
Nodes (13): allowedPredecessors(), isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), flagBroadcastReply(), isReplyAttributable(), LatestBroadcastRecipient (+5 more)

### Community 13 - "create.ts"
Cohesion: 0.18
Nodes (17): AccountRow, clip(), CreateInvoiceInput, CreateInvoiceResult, INVOICE_BUCKET, computeInvoice(), InvoiceInputError, InvoiceKind (+9 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (49): NewRecipient, attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+41 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.06
Nodes (55): @supabase/supabase-js, POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs (+47 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.13
Nodes (25): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+17 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.11
Nodes (37): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+29 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "account-access-alert.tsx"
Cohesion: 0.47
Nodes (6): AccountAccessAlert(), Alert(), AlertAction(), AlertDescription(), AlertTitle(), alertVariants

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (24): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+16 more)

### Community 27 - "template-manager.tsx"
Cohesion: 0.09
Nodes (21): TemplatesPage(), handleLogoUpload(), CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyButton(), emptyForm, HEADER_FORMATS (+13 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "query/route.ts"
Cohesion: 0.36
Nodes (9): POST(), GET(), computeDemoDashboardOverview(), ensureCustomDemoHydrated(), executeDemoRpc(), getDemoDb(), persistDemoDb(), getDemoBusinessConfigServer() (+1 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.08
Nodes (40): maxDuration, POST(), t, BroadcastResult, POST(), t, saveDetails(), BroadcastError (+32 more)

### Community 31 - "server-mode.ts"
Cohesion: 0.30
Nodes (8): POST(), seedCustomDemoDb(), CustomDemoBusinessConfig, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME, DEMO_OWNER_ID, DEMO_USER_COOKIE_NAME, encodeCustomDemoConfig()

### Community 32 - "flows/engine.ts"
Cohesion: 0.10
Nodes (40): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+32 more)

### Community 33 - "deliver.ts"
Cohesion: 0.15
Nodes (12): deliverOne(), DELIVERY_TIMEOUT_MS, dispatchWebhookEvent(), EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls, makeDb() (+4 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.16
Nodes (14): applyDemoStatusUpdates(), extractInboundMessages(), maxDuration, h, stopBody, POST(), recordActivity(), AdminLike (+6 more)

### Community 35 - "tag-events.ts"
Cohesion: 0.15
Nodes (18): AutomationContext, runAutomationsForTrigger(), trigger(), getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, addContactTagAndDispatch(), AddContactTagAndDispatchInput, AddContactTagResult (+10 more)

### Community 36 - "api-context.ts"
Cohesion: 0.09
Nodes (29): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), API_SCOPES, ApiScope (+21 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "Button"
Cohesion: 0.05
Nodes (90): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+82 more)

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
Cohesion: 0.22
Nodes (20): GET(), POST(), GET(), GET(), GET(), fakeSupabase(), mocks, params (+12 more)

### Community 43 - "contact-detail-view.tsx"
Cohesion: 0.05
Nodes (59): ContactWithTags, ContactDetailView(), copyPhone(), toggleTag(), ContactDetailViewProps, ContactForm(), handleSubmit(), ADD_NODE_TYPES (+51 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.08
Nodes (40): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), Sidebar() (+32 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.18
Nodes (16): GET(), fakeSupabase(), mocks, GET(), buildPage(), Cursor, decodeCursor(), DEFAULT_LIMIT (+8 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "overview.ts"
Cohesion: 0.08
Nodes (32): MessageVolumeCard(), Stat(), View, bucketDate(), busiestBucket(), busiestHours(), Change, DashboardSummaryStats (+24 more)

### Community 50 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2 (+36 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.11
Nodes (16): handleImport(), assignImportedContactTags(), ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult (+8 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.26
Nodes (12): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+4 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (16): INVOICE_KIND_TITLES, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty() (+8 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.12
Nodes (28): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+20 more)

### Community 55 - "wa-identity.ts"
Cohesion: 0.22
Nodes (12): cleanBsuid(), cleanUsername(), hasUsableIdentity(), identityDisplayName(), isBusinessScopedUserId(), resolveInboundIdentity(), LEGACY_CONTACT, USERNAME_ONLY_CONTACT (+4 more)

### Community 56 - "template-validators.ts"
Cohesion: 0.06
Nodes (62): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection(), initialIndustry(), PhoneCard(), renderBody() (+54 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.09
Nodes (24): handleSave(), AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult (+16 more)

### Community 59 - "lead-source.ts"
Cohesion: 0.16
Nodes (16): ExtractedInbound, WhatsAppMessage, copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes() (+8 more)

### Community 60 - "broadcasts/page.tsx"
Cohesion: 0.22
Nodes (18): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), initialsOf() (+10 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.11
Nodes (31): EditAutomationPage(), load(), expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderInitial (+23 more)

### Community 62 - "InteractiveBuilder"
Cohesion: 0.27
Nodes (6): add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (17): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+9 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.12
Nodes (20): addStepAt(), deleteStepAt(), moveStepAt(), updateStep(), cid(), newStepId(), StepListProps, atPath() (+12 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.29
Nodes (16): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+8 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.10
Nodes (28): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+20 more)

### Community 68 - "download.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.11
Nodes (15): ExecuteArgs, STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), reply() (+7 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (37): RequireRoleProps, Member, DraftState, AuthContextValue, Profile, AccountContext, AccountRole, t (+29 more)

### Community 72 - "getCurrentAccount"
Cohesion: 0.08
Nodes (34): @supabase/ssr, GET(), ProfileRow, t, DELETE(), GET(), isValidFallbackPolicy(), PUT() (+26 more)

### Community 73 - "interactive.ts"
Cohesion: 0.15
Nodes (20): nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation(), validateTriggerForActivation(), ValidationIssue, walk() (+12 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.12
Nodes (27): NodeData, Props, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue (+19 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (18): ALLOWED, clearsRejectionReason(), normalizeStatus(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate() (+10 more)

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

### Community 80 - "quick-replies/[id]/route.ts"
Cohesion: 0.18
Nodes (13): DELETE(), notFound(), PATCH(), t, h, QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch() (+5 more)

### Community 81 - "createInvoice"
Cohesion: 0.16
Nodes (19): InvoiceSettings(), handleSave(), isMissingSchema(), AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), createInvoice() (+11 more)

### Community 82 - "overview-header.tsx"
Cohesion: 0.21
Nodes (17): AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), NEW_ITEMS, OverviewHeader(), partOfDay() (+9 more)

### Community 83 - "attention-row.tsx"
Cohesion: 0.18
Nodes (15): AttentionRow(), TileBody(), Tone, TONE_CLASS, KpiRow(), KpiTileSkeleton(), TargetBar(), Sparkline() (+7 more)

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

### Community 88 - "package.json"
Cohesion: 0.07
Nodes (38): eslintConfig, author, bugs, url, description, devDependencies, eslint@^9, eslint-config-next@16.3.8 (+30 more)

### Community 89 - "cn"
Cohesion: 0.04
Nodes (83): @base-ui/react, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+75 more)

### Community 90 - "MessageTemplate"
Cohesion: 0.16
Nodes (14): Step1Props, Step3Props, TemplatePickerProps, TemplateFormData, baseLanguage(), renderTemplateBody(), ResolvedTemplate, pick() (+6 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.12
Nodes (18): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), decideFallback() (+10 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (14): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+6 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.20
Nodes (17): InboxPage(), InboxPageInner(), useRealtime(), parseInboxFilter(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs() (+9 more)

### Community 96 - "health/route.ts"
Cohesion: 0.25
Nodes (10): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, getPhoneNumberHealth(), MessagingLimit, parseMessagingLimit() (+2 more)

### Community 97 - "templates/[id]/route.ts"
Cohesion: 0.19
Nodes (14): DELETE(), EDITABLE_STATUSES, isDryRun(), PATCH(), t, meta, params, patchTemplate() (+6 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.25
Nodes (14): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS (+6 more)

### Community 101 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.17
Nodes (10): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), ConnectWhatsAppModal(), close(), saveIds() (+2 more)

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

### Community 108 - "header-status-pills.tsx"
Cohesion: 0.24
Nodes (8): BADGE, DOT, QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange(), UnreadChange, QualityRating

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
Cohesion: 0.22
Nodes (16): AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds() (+8 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.17
Nodes (12): BillingPage(), TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES (+4 more)

### Community 116 - "presence.ts"
Cohesion: 0.21
Nodes (13): PresenceMap, UsePresenceResult, derivePresence(), formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel() (+5 more)

### Community 117 - "knowledge/[id]/route.ts"
Cohesion: 0.15
Nodes (16): DELETE(), GET(), Params, PATCH(), t, describeError(), POST(), t (+8 more)

### Community 118 - "message-composer.tsx"
Cohesion: 0.04
Nodes (73): date-fns, AutomationCard(), AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON (+65 more)

### Community 119 - "ssrf.ts"
Cohesion: 0.19
Nodes (12): RFC-6052, RFC-6890, DeliverableUrlOptions, isDeliverableUrl(), isPrivateOrReservedIp(), isReservedIPv4(), isReservedIPv6(), normalizedHostSet() (+4 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "business-reaction.ts"
Cohesion: 0.14
Nodes (14): findOrCreateConversation(), POST(), t, CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult() (+6 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.14
Nodes (20): checkDuplicate(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, dedupeByPhone(), ExistingContact (+12 more)

### Community 124 - "Message"
Cohesion: 0.09
Nodes (22): ConversationItemProps, MediaLightboxProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, UseRealtimeOptions, ApiConversation, ApiMessage (+14 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "decrypt"
Cohesion: 0.18
Nodes (16): bad(), DELETE(), GET(), POST(), t, h, post(), clearDemoAiCookie() (+8 more)

### Community 127 - "isDemoModeServer"
Cohesion: 0.27
Nodes (9): DELETE(), dynamic, GET(), POST(), emitDemoChange(), getDemoEvents(), resetDemoDb(), updateSideEffects() (+1 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 130 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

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
Cohesion: 0.15
Nodes (27): engineSendInteractive(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta(), t, engineSendInteractiveButtons(), engineSendInteractiveList() (+19 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "morning-cockpit.tsx"
Cohesion: 0.38
Nodes (6): buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), MorningCockpitProps, StaffRankEntry, FollowUpStoryItem

### Community 142 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 143 - "submit/route.ts"
Cohesion: 0.17
Nodes (14): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+6 more)

### Community 144 - "business-reaction.ts"
Cohesion: 0.20
Nodes (12): MessageBubbleProps, MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction() (+4 more)

### Community 145 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 146 - "vitest"
Cohesion: 0.05
Nodes (24): nextConfig, SECURITY_HEADERS, withNextIntl, vitest, saveCustomFields(), handleContextMenu(), catalogueCardText(), handlePick() (+16 more)

### Community 147 - "dashboard/page.tsx"
Cohesion: 0.13
Nodes (20): DashboardPage(), DashboardPageInner(), FreePlanBanner(), ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize (+12 more)

### Community 148 - "download.ts"
Cohesion: 0.80
Nodes (4): clickAnchor(), downloadMediaMessage(), openInNewTab(), t

### Community 149 - "sync/route.ts"
Cohesion: 0.17
Nodes (14): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+6 more)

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

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "db.ts"
Cohesion: 0.12
Nodes (24): handleClearDemoAndConnect(), applyFilter(), cloneRow(), ensureTable(), executeDemoQuery(), g, hydrateRow(), matchesOrExpression() (+16 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "transcribe.ts"
Cohesion: 0.31
Nodes (11): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+3 more)

### Community 162 - "translate-request.ts"
Cohesion: 0.08
Nodes (24): GET(), t, AppLocale, isAppLocale(), LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES (+16 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.17
Nodes (13): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, UploadAccountMediaResult, kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER (+5 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 170 - "contacts.ts"
Cohesion: 0.17
Nodes (18): maxDuration, PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+10 more)

### Community 171 - "tags/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params

### Community 178 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

### Community 204 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 205 - "layout.ts"
Cohesion: 0.22
Nodes (9): @dagrejs/dagre@^3.1.3, @dagrejs/dagre, autoLayout(), DEFAULTS, LayoutEdge, LayoutNode, LayoutOptions, LayoutPosition (+1 more)

### Community 206 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 207 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 211 - "template-message-view.ts"
Cohesion: 0.29
Nodes (8): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), templateNamesInMessages(), IMAGE_TEMPLATE

### Community 215 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 218 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 222 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1617 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `send-message.ts`, `getT`, `next`, `@supabase/supabase-js`, `createClient`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `create.ts`, `meta-api.ts`, `vision.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `broadcast-core.ts`, `flows/engine.ts`, `deliver.ts`, `whatsapp/route.ts`, `tag-events.ts`, `api-context.ts`, `requireApiKey`, `contact-detail-view.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `overview.ts`, `resolve-import-tags.ts`, `inbox-filters.ts`, `custom-business.ts`, `wa-identity.ts`, `template-validators.ts`, `peek-result.ts`, `lead-source.ts`, `broadcasts/page.tsx`, `automations/new/page.tsx`, `webhook/route.test.ts`, `builder-tree.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `interactive.ts`, `flow-editor-state.tsx`, `template-webhook.ts`, `quick-replies/[id]/route.ts`, `createInvoice`, `account-status-cache.test.ts`, `flows/validate.ts`, `package.json`, `cn`, `MessageTemplate`, `usage/route.ts`, `flows/cron/route.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `templates/[id]/route.ts`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `header-status-pills.tsx`, `flows/[id]/route.test.ts`, `presence.ts`, `knowledge/[id]/route.ts`, `message-composer.tsx`, `ssrf.ts`, `business-reaction.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `Message`, `decrypt`, `ref_node_crypto`, `proxy-response-headers.ts`, `roles.ts`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `dispatch.test.ts`, `submit/route.ts`, `business-reaction.ts`, `linkify-text.test.ts`, `dashboard/page.tsx`, `sync/route.ts`, `error-screen.tsx`, `transcribe.ts`, `translate-request.ts`, `upload-media.ts`, `contacts.ts`, `tags/route.ts`, `filename.ts`, `create.test.ts`, `layout.ts`, `contactSearchFilter`, `meta-send.test.ts`, `template-message-view.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-4180` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.04604582409460458 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `send-message.ts`, `getT`, `@supabase/supabase-js`, `createClient`, `types/index.ts`, `whatsapp/config/route.ts`, `flow-builder.tsx`, `automation-builder.tsx`, `icon.tsx`, `submit/route.ts`, `vitest`, `@supabase/supabase-js`, `webhook/route.ts`, `sync/route.ts`, `dashboard/page.tsx`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `query/route.ts`, `broadcast-core.ts`, `server-mode.ts`, `translate-request.ts`, `whatsapp/route.ts`, `(auth)/layout.tsx`, `api-context.ts`, `Button`, `join/layout.tsx`, `contacts.ts`, `tags/route.ts`, `browser-notify.ts`, `use-theme.tsx`, `contact-detail-view.tsx`, `dependencies`, `broadcasts/page.tsx`, `automations/new/page.tsx`, `getCurrentAccount`, `flow-editor-state.tsx`, `quick-replies/[id]/route.ts`, `overview-header.tsx`, `attention-row.tsx`, `package.json`, `cn`, `usage/route.ts`, `flows/cron/route.ts`, `message-thread.tsx`, `health/route.ts`, `templates/[id]/route.ts`, `invitations/route.ts`, `integrations/page.tsx`, `header-status-pills.tsx`, `billing/page.tsx`, `knowledge/[id]/route.ts`, `message-composer.tsx`, `decrypt`, `isDemoModeServer`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07922705314009662 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `@supabase/supabase-js` to `Button`, `send-message.ts`, `getT`, `next`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-status.ts`, `create.ts`, `submit/route.ts`, `business-reaction.ts`, `dashboard/page.tsx`, `webhook/route.ts`, `db.ts`, `broadcast-core.ts`, `deliver.ts`, `tag-events.ts`, `api-context.ts`, `contacts.ts`, `message-status-sync.ts`, `overview.ts`, `dependencies`, `resolve-import-tags.ts`, `use-broadcast-sending.ts`, `getCurrentAccount`, `template-webhook.ts`, `create.test.ts`, `createInvoice`, `package.json`, `MessageTemplate`, `flows/cron/route.ts`, `callback.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `presence.ts`, `knowledge/[id]/route.ts`, `Step2SelectAudience`, `Message`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `getT` be split into smaller, more focused modules?**
  _Cohesion score 0.06834733893557422 - nodes in this community are weakly interconnected._
# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 769 files · ~602,142 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4885 nodes · 14929 edges · 227 communities (179 shown, 48 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `24f5603a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- broadcasts/new/page.tsx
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
- whatsapp-config.tsx
- messages.test.ts
- broadcasts/[id]/page.tsx
- members-tab.tsx
- Endpoints
- db.ts
- broadcast-core.ts
- server-mode.ts
- flows/engine.ts
- ssrf.ts
- whatsapp/route.ts
- tag-write.ts
- api-context.ts
- 001_initial_schema.sql
- Button
- conversations
- broadcasts
- use-theme.tsx
- conversation-list.tsx
- ContactDetailView
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- deal-form.tsx
- dependencies
- resolve-import-tags.ts
- inbox-filters.ts
- pdf.ts
- custom-business.ts
- ai/types.ts
- template-gallery.tsx
- env
- peek-result.ts
- lead-source.ts
- broadcasts/page.tsx
- automations/new/page.tsx
- package.json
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
- interactive-builder.tsx
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- quick-replies/[id]/route.ts
- createInvoice
- flow-editor-shell.tsx
- flow-builder.tsx
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- cn
- trigger-meta.ts
- usage/route.ts
- flows/cron/route.ts
- webhooks/route.ts
- callback.ts
- message-thread.tsx
- account.ts
- phone-utils.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- broadcast-audience.test.ts
- header-status-pills.tsx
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
- translate.ts
- @supabase/supabase-js
- dropdown-menu.tsx
- dashboard-shell.tsx
- WACRM — Real WhatsApp Go-Live Checklist
- business-reaction.ts
- run-integrity.test.ts
- Step2SelectAudience
- conversations/[id]/route.ts
- Product
- decrypt
- template-validators.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- template-send-builder.ts
- proxy-response-headers.ts
- use-auth.tsx
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- ContactsPage
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- broadcast-delivery-lease.ts
- time-of-day.ts
- message-actions.tsx
- submit/route.ts
- business-reaction.ts
- linkify-text.test.ts
- vitest
- broadcast-status.ts
- flows/engine.test.ts
- sync/route.ts
- settings-sections.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- gallery.ts
- contact_links
- festive-templates.ts
- error-screen.tsx
- db.ts
- 065_referrals.sql
- pull_request_template.md
- locales.ts
- next
- upload-media.ts
- handoff-reply.ts
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- safety.ts
- contacts.ts
- tags/route.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- AutomationTriggerType
- filename.ts
- postcss.config.mjs
- vercel.json
- addContactTag
- create.test.ts
- flow-canvas.tsx
- contactSearchFilter
- scopes.ts
- eslint.config.mjs
- page-bounds.ts
- template-message-view.ts
- collectVariableSlots
- notifications
- contacts/route.test.ts
- contact-picker.ts
- words.ts
- clsx
- @dnd-kit/sortable
- linkify-react
- repository
- pdf-lib
- tw-animate-css@^1.4.0
- message_templates_account_name_language_key
- toApiSteps

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 189 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 147 edges
6. `next-intl` - 141 edges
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
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (227 total, 48 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (133): lucide-react, next-intl, sonner, TEMPLATE_ICON, TEMPLATE_ORDER, ContactWithTags, PAGE_SIZE_OPTIONS, describeTrigger() (+125 more)

### Community 1 - "broadcasts/new/page.tsx"
Cohesion: 0.14
Nodes (11): FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), steps, Step1ChooseTemplate(), fetchTemplates(), Step2SelectAudience() (+3 more)

### Community 2 - "send-message.ts"
Cohesion: 0.09
Nodes (30): interactivePayloadPreviewText(), MEDIA_KINDS, SendMessageParams, SendMessageResult, sendMessageToConversation(), applyPendingMessageStatuses, CapturedWrites, expectSendError() (+22 more)

### Community 3 - "getT"
Cohesion: 0.12
Nodes (32): aiRequestTimeoutMs(), MAX_OUTPUT_TOKENS, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+24 more)

### Community 4 - "next"
Cohesion: 0.05
Nodes (76): RFC-6585, DELETE(), t, GET(), POST(), t, DELETE(), t (+68 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.10
Nodes (29): DELETE(), GET(), PATCH(), t, chain(), h, params, BuilderStepInput (+21 more)

### Community 6 - "createClient"
Cohesion: 0.04
Nodes (69): AutomationLogsPage(), load(), StatusBadge(), StepRow(), AutomationsPage(), confirmDelete(), duplicate(), load() (+61 more)

### Community 7 - "types/index.ts"
Cohesion: 0.10
Nodes (41): GET(), appendResults(), AutomationContext, AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), executeStepsFrom(), expireAwaitingReplies() (+33 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (42): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+34 more)

### Community 10 - "flow-builder.tsx"
Cohesion: 0.04
Nodes (68): TemplatesPage(), AutomationResources, ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType (+60 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.14
Nodes (24): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), BranchColumn(), ConditionBranches(), ContactFieldSelect(), DealPipelineFields() (+16 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.19
Nodes (11): isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), isReplyAttributable(), LatestBroadcastRecipient, RecipientStatusEvent, RecipientStatusFailure (+3 more)

### Community 13 - "create.ts"
Cohesion: 0.20
Nodes (15): AccountRow, CreateInvoiceInput, INVOICE_BUCKET, computeInvoice(), InvoiceInputError, InvoiceKind, InvoiceLine, InvoiceLineInput (+7 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.04
Nodes (55): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+47 more)

### Community 16 - "vision.ts"
Cohesion: 0.26
Nodes (13): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+5 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.11
Nodes (37): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+29 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.08
Nodes (40): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), handleReaction() (+32 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.11
Nodes (37): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+29 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "whatsapp-config.tsx"
Cohesion: 0.12
Nodes (18): @base-ui/react, AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig() (+10 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.15
Nodes (14): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+6 more)

### Community 27 - "members-tab.tsx"
Cohesion: 0.09
Nodes (28): InviteRole, RolePage(), ROLES, STEPS, DeltaBadge(), KpiTile(), TONE_CLASS, computeStageProbability() (+20 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.16
Nodes (25): dynamic, GET(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated() (+17 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+22 more)

### Community 31 - "server-mode.ts"
Cohesion: 0.22
Nodes (13): DELETE(), POST(), POST(), resetDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+5 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.07
Nodes (32): RFC-6052, RFC-6890, audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget() (+24 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.10
Nodes (25): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), maxDuration, h, stopBody, POST(), POST() (+17 more)

### Community 35 - "tag-write.ts"
Cohesion: 0.32
Nodes (8): addContactTagIfAbsent(), assertContactAndTagOwnership(), ContactTagWriteError, ContactTagWriteInput, removeContactTag(), t, FakeOptions, input

### Community 36 - "api-context.ts"
Cohesion: 0.12
Nodes (25): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+17 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "Button"
Cohesion: 0.07
Nodes (70): react, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage() (+62 more)

### Community 39 - "conversations"
Cohesion: 0.08
Nodes (31): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+23 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "conversation-list.tsx"
Cohesion: 0.10
Nodes (25): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+17 more)

### Community 43 - "ContactDetailView"
Cohesion: 0.09
Nodes (20): ContactDetailView(), saveCustomFields(), NodeEditSheet(), DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue() (+12 more)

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

### Community 49 - "deal-form.tsx"
Cohesion: 0.15
Nodes (20): DealCard(), DealCardProps, formatDate(), initials(), useNow(), DealFormProps, PipelineAnalyticsProps, DraggableDealCard() (+12 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@^4.4.0, lucide-react@^1.70.0, next@16.3.8, next-intl@^4.14.9, opus-recorder@^8.0.5 (+20 more)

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
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "ai/types.ts"
Cohesion: 0.12
Nodes (16): ARGS, h, PROFORMA_SENTINEL, GenerateArgs, parseGeneration(), parseProformaRequest(), PROFORMA_MAX_ITEMS, sameEndpoint() (+8 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.11
Nodes (29): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateCover(), TemplateGallery(), useLibraryTemplate() (+21 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.20
Nodes (13): copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE (+5 more)

### Community 60 - "broadcasts/page.tsx"
Cohesion: 0.26
Nodes (15): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), Table() (+7 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.22
Nodes (14): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, AUTOMATION_TEMPLATES, AutomationTemplateDefinition (+6 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (21): author, bugs, url, @dagrejs/dagre@^3.1.3, @dnd-kit/core@^6.3.1, @dnd-kit/utilities@^3.2.2, linkifyjs@^4.4.0, description (+13 more)

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.12
Nodes (22): AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt(), updateStep(), cid(), newStepId(), ResourcesProvider() (+14 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.27
Nodes (17): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+9 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.15
Nodes (18): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+10 more)

### Community 68 - "download.ts"
Cohesion: 0.13
Nodes (21): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.11
Nodes (14): ExecuteArgs, STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), resolve() (+6 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (34): DraftState, t, templateStatusConfig, TemplateStatusDisplay, Account, ActivityLog, AssignConversationStepConfig, AutomationLogStatus (+26 more)

### Community 72 - "getCurrentAccount"
Cohesion: 0.09
Nodes (33): POST(), t, POST(), DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody (+25 more)

### Community 73 - "interactive-builder.tsx"
Cohesion: 0.07
Nodes (35): blankConfig(), MessageComposerProps, blankButtonsPayload(), blankListPayload(), ButtonsEditor(), add(), Field(), InteractiveBuilder() (+27 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.22
Nodes (18): NodeData, Props, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue (+10 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.15
Nodes (14): clearsRejectionReason(), templateStatusFromWebhookEvent(), createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate(), handleTemplateWebhookChange(), StubParams (+6 more)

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
Cohesion: 0.27
Nodes (8): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload

### Community 81 - "createInvoice"
Cohesion: 0.16
Nodes (19): Catalogue, AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), clip(), createInvoice(), CreateInvoiceResult (+11 more)

### Community 82 - "flow-editor-shell.tsx"
Cohesion: 0.20
Nodes (14): FlowEditorPage(), EntryPicker(), FlowBuilder(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, SegButton(), useMatchMedia() (+6 more)

### Community 83 - "flow-builder.tsx"
Cohesion: 0.23
Nodes (15): NodeCard(), NodeConfigWithAdvanced(), FlowNodeCard(), slotColor(), NODE_CATEGORIES, NODE_HUE, NODE_META, NodeCategory (+7 more)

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
Cohesion: 0.10
Nodes (20): devDependencies, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/qrcode@^1.5.6, @types/react@^19 (+12 more)

### Community 89 - "cn"
Cohesion: 0.04
Nodes (121): AgentsPage(), Tab, DashboardPage(), DashboardPageInner(), AiPlayground(), handleKeyDown(), send(), FreePlanBanner() (+113 more)

### Community 90 - "trigger-meta.ts"
Cohesion: 0.12
Nodes (14): InteractiveReplyConfig(), KeywordMatchConfig(), TriggerCard(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, isKnownTrigger(), RelativeTimeKey (+6 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.18
Nodes (24): GET(), POST(), GET(), params, DELETE(), GET(), PATCH(), GET() (+16 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.14
Nodes (25): InboxPage(), InboxPageInner(), ConversationItemProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions (+17 more)

### Community 96 - "account.ts"
Cohesion: 0.14
Nodes (17): GET(), ProfileRow, t, GET(), POST(), t, CACHE_HEADERS, EMPTY (+9 more)

### Community 97 - "phone-utils.ts"
Cohesion: 0.29
Nodes (12): checkDuplicate(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+4 more)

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

### Community 102 - "header-status-pills.tsx"
Cohesion: 0.12
Nodes (17): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), BADGE, DOT, HeaderStatusPills() (+9 more)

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

### Community 108 - "sidebar.tsx"
Cohesion: 0.20
Nodes (12): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+4 more)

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
Nodes (17): AudienceType, countAudience(), countOptedOutContacts(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator, fetchAllContacts(), fetchAudienceContactIds() (+9 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.12
Nodes (16): TABS, TERM_MONTHS, InvitePage(), referralCode(), CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR (+8 more)

### Community 116 - "translate.ts"
Cohesion: 0.09
Nodes (23): themeState, buildHandoffSummary(), truncate(), groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB (+15 more)

### Community 117 - "@supabase/supabase-js"
Cohesion: 0.09
Nodes (14): @supabase/supabase-js, chunkText(), ROW, CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker() (+6 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.20
Nodes (21): AutomationCard(), AddButton(), AddNodeButton(), ContactSidebar(), toggleBlock(), ConversationList(), Header(), HeaderProps (+13 more)

### Community 119 - "dashboard-shell.tsx"
Cohesion: 0.23
Nodes (10): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+2 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "business-reaction.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (11): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, parseContactCsv(), ParseContactCsvResult (+3 more)

### Community 124 - "conversations/[id]/route.ts"
Cohesion: 0.24
Nodes (7): ContactFilters, CONVERSATION_SELECT, matchesContactFilters(), normalizeConversation(), normalizeConversations(), RawContact, RawConversation

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "decrypt"
Cohesion: 0.14
Nodes (23): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+15 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.37
Nodes (14): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, baseValid, validateBody() (+6 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "template-send-builder.ts"
Cohesion: 0.27
Nodes (11): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+3 more)

### Community 130 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 131 - "use-auth.tsx"
Cohesion: 0.11
Nodes (32): ProjectsPage(), RequireRole(), RequireRoleProps, LockedFeatureCard(), AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton() (+24 more)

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

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.09
Nodes (37): POST(), t, engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput, SendInteractiveArgs, SendTemplateArgs (+29 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 141 - "time-of-day.ts"
Cohesion: 0.32
Nodes (10): set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE, listTimeZones(), minutesInTimeZone() (+2 more)

### Community 142 - "message-actions.tsx"
Cohesion: 0.23
Nodes (8): MessageActions(), QUICK_EMOJIS, Popover(), PopoverContent(), PopoverDescription(), PopoverHeader(), PopoverTitle(), PopoverTrigger()

### Community 143 - "submit/route.ts"
Cohesion: 0.07
Nodes (34): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+26 more)

### Community 144 - "business-reaction.ts"
Cohesion: 0.22
Nodes (11): MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW (+3 more)

### Community 145 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 146 - "vitest"
Cohesion: 0.08
Nodes (18): vitest, handleContextMenu(), handleSave(), BuilderCall, createClient, makeClient(), AssignmentResult, resolveAssignmentResult() (+10 more)

### Community 147 - "broadcast-status.ts"
Cohesion: 0.26
Nodes (11): allowedPredecessors(), broadcastStatusConfig, getBroadcastStatus(), getRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+3 more)

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "sync/route.ts"
Cohesion: 0.11
Nodes (19): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+11 more)

### Community 150 - "settings-sections.ts"
Cohesion: 0.31
Nodes (8): DEFAULT_SECTION, isSection(), RAIL_GROUPS, resolveSection(), SECTION_META, SectionMeta, SETTINGS_SECTIONS, SettingsSection

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 154 - "gallery.ts"
Cohesion: 0.31
Nodes (6): MediaLightboxProps, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem, MediaGalleryKind

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "db.ts"
Cohesion: 0.11
Nodes (13): handleClearDemoAndConnect(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), createDemoClientFromTransport(), DemoTransport, RealtimeListener (+5 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "locales.ts"
Cohesion: 0.28
Nodes (7): AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, mergeMessages(), Messages

### Community 162 - "next"
Cohesion: 0.05
Nodes (47): nextConfig, SECURITY_HEADERS, withNextIntl, next, @supabase/ssr, GET(), POST(), t (+39 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.16
Nodes (15): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, UploadAccountMediaResult, downloadMedia(), kindForMime(), MIRROR_BUCKET (+7 more)

### Community 164 - "handoff-reply.ts"
Cohesion: 0.42
Nodes (7): DEFAULT_HOLDING_REPLIES, HOLDING_REPLY_MAX, HOLDING_REPLY_WINDOW_MS, HoldingLanguage, holdingLanguage(), holdingReplyThrottled(), pickHoldingReply()

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 170 - "contacts.ts"
Cohesion: 0.09
Nodes (28): maxDuration, GET(), PATCH(), POST(), mocks, POST(), mocks, addContactTags() (+20 more)

### Community 171 - "tags/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params

### Community 177 - "AutomationTriggerType"
Cohesion: 0.36
Nodes (7): EditAutomationPage(), load(), BuilderInitial, fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 178 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

### Community 203 - "addContactTag"
Cohesion: 0.39
Nodes (7): handleBulkTag(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag(), mutateContactTag()

### Community 204 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 205 - "flow-canvas.tsx"
Cohesion: 0.12
Nodes (21): ADD_NODE_TYPES, CanvasAddNodeButton(), FlowCanvasInner(), NODE_TYPES, groupNodeTypesByCategory(), DropdownMenuGroup(), DropdownMenuLabel(), applyEdgeConnection() (+13 more)

### Community 206 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 207 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 208 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 209 - "page-bounds.ts"
Cohesion: 0.67
Nodes (4): lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 211 - "template-message-view.ts"
Cohesion: 0.18
Nodes (14): Step1Props, MessageBubbleProps, TemplatePickerProps, TemplateFormData, LibraryContent, bodyMatches(), escapeRegExp(), matchMessageTemplate() (+6 more)

### Community 214 - "collectVariableSlots"
Cohesion: 0.40
Nodes (5): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection()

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
- **7 isolated node(s):** `RFC-6052`, `RFC-6890`, `RFC-1918`, `RFC-1918`, `PATH` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1622 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `Button`, `send-message.ts`, `getT`, `next`, `@supabase/supabase-js`, `createClient`, `types/index.ts`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `create.ts`, `meta-api.ts`, `vision.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `broadcast-core.ts`, `ssrf.ts`, `whatsapp/route.ts`, `tag-write.ts`, `api-context.ts`, `ContactDetailView`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `deal-form.tsx`, `resolve-import-tags.ts`, `inbox-filters.ts`, `custom-business.ts`, `ai/types.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-source.ts`, `package.json`, `webhook/route.test.ts`, `builder-tree.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `getCurrentAccount`, `interactive-builder.tsx`, `flow-editor-state.tsx`, `template-webhook.ts`, `quick-replies/[id]/route.ts`, `createInvoice`, `flow-builder.tsx`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `cn`, `usage/route.ts`, `flows/cron/route.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `phone-utils.ts`, `invitations/route.ts`, `broadcast-audience.test.ts`, `header-status-pills.tsx`, `paged-query.ts`, `sidebar.tsx`, `flows/[id]/route.test.ts`, `billing/page.tsx`, `translate.ts`, `@supabase/supabase-js`, `business-reaction.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `conversations/[id]/route.ts`, `decrypt`, `template-validators.ts`, `template-send-builder.ts`, `proxy-response-headers.ts`, `use-auth.tsx`, `use-unread-notifications.ts`, `flows/meta-send.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `time-of-day.ts`, `submit/route.ts`, `business-reaction.ts`, `linkify-text.test.ts`, `broadcast-status.ts`, `flows/engine.test.ts`, `sync/route.ts`, `gallery.ts`, `error-screen.tsx`, `next`, `upload-media.ts`, `handoff-reply.ts`, `safety.ts`, `contacts.ts`, `tags/route.ts`, `filename.ts`, `create.test.ts`, `flow-canvas.tsx`, `contactSearchFilter`, `scopes.ts`, `page-bounds.ts`, `template-message-view.ts`, `contacts/route.test.ts`, `contact-picker.ts`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **What connects `RFC-6052`, `RFC-6890`, `RFC-1918` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.03921060810110846 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `broadcasts/new/page.tsx`, `use-auth.tsx`, `next`, `@supabase/supabase-js`, `createClient`, `types/index.ts`, `whatsapp/config/route.ts`, `flow-builder.tsx`, `automation-builder.tsx`, `submit/route.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `sync/route.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `db.ts`, `broadcast-core.ts`, `server-mode.ts`, `locales.ts`, `whatsapp/route.ts`, `api-context.ts`, `Button`, `use-theme.tsx`, `contacts.ts`, `tags/route.ts`, `conversation-list.tsx`, `browser-notify.ts`, `AutomationTriggerType`, `dependencies`, `deal-form.tsx`, `broadcasts/page.tsx`, `automations/new/page.tsx`, `package.json`, `getCurrentAccount`, `flow-editor-state.tsx`, `flow-editor-shell.tsx`, `cn`, `usage/route.ts`, `flows/cron/route.ts`, `message-thread.tsx`, `account.ts`, `invitations/route.ts`, `header-status-pills.tsx`, `sidebar.tsx`, `billing/page.tsx`, `dropdown-menu.tsx`, `dashboard-shell.tsx`, `decrypt`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `broadcasts/new/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13970588235294118 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `@supabase/supabase-js` to `Button`, `send-message.ts`, `use-auth.tsx`, `next`, `types/index.ts`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-delivery-lease.ts`, `create.ts`, `broadcast-status.ts`, `submit/route.ts`, `business-reaction.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `members-tab.tsx`, `db.ts`, `broadcast-core.ts`, `ssrf.ts`, `next`, `tag-write.ts`, `api-context.ts`, `contacts.ts`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `ai/types.ts`, `package.json`, `getCurrentAccount`, `template-webhook.ts`, `create.test.ts`, `createInvoice`, `cn`, `flows/cron/route.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `phone-utils.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `translate.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08902439024390243 - nodes in this community are weakly interconnected._
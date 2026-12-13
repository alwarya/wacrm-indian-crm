# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 771 files · ~604,515 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4905 nodes · 15001 edges · 237 communities (189 shown, 48 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d02c85f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- template-manager.tsx
- send-message.ts
- getT
- next
- @supabase/supabase-js
- createClient
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- node-config-form.tsx
- dashboard/page.tsx
- kpi-tile.tsx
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
- cn
- messages.test.ts
- broadcasts/[id]/page.tsx
- useAuth
- Endpoints
- db.ts
- broadcast-core.ts
- overview-header.tsx
- flows/engine.ts
- deliver.ts
- whatsapp/route.ts
- tag-write.ts
- api-context.ts
- 001_initial_schema.sql
- Button
- conversations
- broadcasts
- use-theme.tsx
- notifications/page.tsx
- flow-canvas.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- deal-form.tsx
- dependencies
- resolve-import-tags.ts
- knowledge.ts
- pdf.ts
- custom-business.ts
- ai/types.ts
- template-gallery.tsx
- env
- peek-result.ts
- lead-source.ts
- ssrf.ts
- automations/new/page.tsx
- package.json
- profiles
- webhook/route.test.ts
- automation-builder.tsx
- message-bubble.tsx
- use-broadcast-sending.ts
- download.ts
- automations/engine.test.ts
- types/index.ts
- DemoQueryBuilder
- toErrorResponse
- interactive.ts
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- MessageTemplate
- createInvoice
- template-components.ts
- flow-builder.tsx
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- overview.ts
- template-header-handle.ts
- usage/route.ts
- flows/cron/route.ts
- webhooks/route.ts
- callback.ts
- message-thread.tsx
- health/route.ts
- Message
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
- translate.ts
- context.ts
- message-thread.tsx
- dashboard-shell.tsx
- WACRM — Real WhatsApp Go-Live Checklist
- translate-request.ts
- run-integrity.test.ts
- Step2SelectAudience
- toApiErrorResponse
- Product
- decrypt
- template-validators.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- header-status-pills.tsx
- proxy-response-headers.ts
- roles.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- ai-usage.tsx
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- broadcast-delivery-lease.ts
- public.claim_referral
- Skeleton
- submit/route.ts
- business-reaction.ts
- linkify-text.test.ts
- vitest
- transcribe.ts
- flows/engine.test.ts
- sync/route.ts
- meta-send.test.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- gallery.ts
- contact_links
- ListEditor
- error-screen.tsx
- db.ts
- 065_referrals.sql
- pull_request_template.md
- DealForm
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
- invoices
- filename.ts
- postcss.config.mjs
- vercel.json
- flows/[id]/route.ts
- create.test.ts
- BuilderNode
- contactSearchFilter
- scopes.ts
- eslint.config.mjs
- page-bounds.ts
- template-message-view.ts
- collectVariableSlots
- PaymentLinkDialog
- send-message.test.ts
- InvitePage
- words.ts
- stage-sync.ts
- icuSignature
- linkify-react
- repository
- proforma.ts
- reward.ts
- message_templates_account_name_language_key
- SendListForm
- builder
- icu-safety.test.ts
- cron-auth.ts
- toLineInput
- 014_message_templates_meta_integration.sql
- 028_webhook_endpoints.sql
- opus-recorder
- shadcn@^4.21.4
- tailwind-merge
- idx_whatsapp_config_registered_at

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 190 edges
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
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (237 total, 48 thin omitted)

### Community 0 - "Button"
Cohesion: 0.06
Nodes (98): lucide-react, next-intl, react, sonner, TEMPLATE_ICON, TEMPLATE_ORDER, FESTIVE_TEMPLATE_CREATED_AT, steps (+90 more)

### Community 1 - "template-manager.tsx"
Cohesion: 0.08
Nodes (24): TemplatesPage(), handleLogoUpload(), CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyButton(), emptyForm, HEADER_FORMATS (+16 more)

### Community 2 - "send-message.ts"
Cohesion: 0.10
Nodes (31): SendInput, SendInteractiveArgs, SendTemplateArgs, SendTextArgs, sendViaMeta(), t, isLegacyFormat(), sendTemplateMessage() (+23 more)

### Community 3 - "getT"
Cohesion: 0.16
Nodes (26): MAX_OUTPUT_TOKENS, AnthropicResponse, generateAnthropic(), normalizeForAnthropic(), t, allowedPrivateHosts(), generateOpenAiCompatible(), request() (+18 more)

### Community 4 - "next"
Cohesion: 0.08
Nodes (42): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+34 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.12
Nodes (22): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+14 more)

### Community 6 - "createClient"
Cohesion: 0.04
Nodes (68): AutomationLogsPage(), load(), StatusBadge(), StepRow(), AutomationsPage(), confirmDelete(), duplicate(), load() (+60 more)

### Community 7 - "types/index.ts"
Cohesion: 0.13
Nodes (40): GET(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), executeAutomation(), executeStepsFrom() (+32 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (44): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+36 more)

### Community 10 - "node-config-form.tsx"
Cohesion: 0.14
Nodes (28): ConditionEditor(), Step3Personalize(), TriggerPanel(), NextNodeRow(), NodeKeySelect(), TextRow(), ConditionCfg, ConditionForm() (+20 more)

### Community 11 - "dashboard/page.tsx"
Cohesion: 0.12
Nodes (22): DashboardPage(), DashboardPageInner(), FreePlanBanner(), ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize (+14 more)

### Community 12 - "kpi-tile.tsx"
Cohesion: 0.19
Nodes (17): KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS, Sparkline(), computeStageProbability() (+9 more)

### Community 13 - "create.ts"
Cohesion: 0.18
Nodes (18): AccountRow, CreateInvoiceInput, INVOICE_BUCKET, computeInvoice(), financialYear(), formatInvoiceNumber(), INVOICE_KIND_TITLES, InvoiceInputError (+10 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (47): attempt(), deleteMessageTemplate(), DeleteMessageTemplateArgs, DownloadMediaArgs, editMessageTemplate(), EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+39 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.13
Nodes (33): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+25 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.10
Nodes (31): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), handleReaction() (+23 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.18
Nodes (33): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, account_invitations, accounts (+25 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.16
Nodes (11): Catalogue, IcuParseError, loadCatalogue(), loadKeys(), loadLeaves(), walk(), MESSAGES_DIR, PARTIAL_LOCALES (+3 more)

### Community 24 - "cn"
Cohesion: 0.05
Nodes (63): @base-ui/react, class-variance-authority, SettingsPage(), SettingsPageInner(), ButtonsEditor(), Field(), InteractiveBuilder(), KindButton() (+55 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.13
Nodes (7): migrations, migrationsDir, migrations, migrationsDir, tablesWithoutDomainData, refreshedCookies, ROTATED

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.06
Nodes (58): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+50 more)

### Community 27 - "useAuth"
Cohesion: 0.05
Nodes (47): describeTrigger(), FlowCard(), STATUS_LABELS(), ProjectsPage(), InviteRole, RolePage(), ROLES, STEPS (+39 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.14
Nodes (29): DELETE(), dynamic, GET(), POST(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview() (+21 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (31): maxDuration, POST(), t, supabaseAdmin(), BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast() (+23 more)

### Community 31 - "overview-header.tsx"
Cohesion: 0.18
Nodes (18): AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), NEW_ITEMS, OverviewHeader(), partOfDay() (+10 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+22 more)

### Community 33 - "deliver.ts"
Cohesion: 0.15
Nodes (12): deliverOne(), DELIVERY_TIMEOUT_MS, dispatchWebhookEvent(), EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls, makeDb() (+4 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.10
Nodes (26): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), GET(), maxDuration, h, stopBody, POST() (+18 more)

### Community 35 - "tag-write.ts"
Cohesion: 0.16
Nodes (16): AutomationContext, getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, addContactTagAndDispatch(), AddContactTagAndDispatchInput, AddContactTagResult, base, mocks (+8 more)

### Community 36 - "api-context.ts"
Cohesion: 0.12
Nodes (25): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+17 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.09
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "Button"
Cohesion: 0.06
Nodes (83): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+75 more)

### Community 39 - "conversations"
Cohesion: 0.10
Nodes (26): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+18 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "notifications/page.tsx"
Cohesion: 0.18
Nodes (13): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+5 more)

### Community 43 - "flow-canvas.tsx"
Cohesion: 0.13
Nodes (26): NodeCard(), ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeEditSheet(), slotColor(), nodeColors() (+18 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.14
Nodes (24): onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_CHANGE_EVENT, BROWSER_NOTIFY_STORAGE_KEY, BrowserNotifyPermission (+16 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.14
Nodes (19): GET(), mocks, fakeSupabase(), mocks, GET(), CONTACT_SELECT, serializeContact(), buildPage() (+11 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "deal-form.tsx"
Cohesion: 0.20
Nodes (13): @dnd-kit/core, DealCard(), DealCardProps, formatDate(), initials(), useNow(), PipelineAnalyticsProps, DraggableDealCard() (+5 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, linkifyjs@^4.4.0 (+21 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 52 - "knowledge.ts"
Cohesion: 0.14
Nodes (11): chunkText(), aiRequestTimeoutMs(), EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+3 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (15): A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty(), HEAD_FILL (+7 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.09
Nodes (38): POST(), BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo() (+30 more)

### Community 55 - "ai/types.ts"
Cohesion: 0.11
Nodes (19): ARGS, h, AI_PROVIDER_DEFAULT_MODEL, HANDOFF_SENTINEL, PROFORMA_SENTINEL, GenerateArgs, parseGeneration(), parseProformaRequest() (+11 more)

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

### Community 60 - "ssrf.ts"
Cohesion: 0.19
Nodes (12): RFC-6052, RFC-6890, DeliverableUrlOptions, isDeliverableUrl(), isPrivateOrReservedIp(), isReservedIPv4(), isReservedIPv6(), normalizedHostSet() (+4 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.12
Nodes (27): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderInitial, BuilderStep, set() (+19 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (21): author, bugs, url, @dagrejs/dagre@^3.1.3, @dnd-kit/utilities@^3.2.2, pdf-lib@^1.17.1, qrcode@^1.5.4, description (+13 more)

### Community 63 - "profiles"
Cohesion: 0.11
Nodes (20): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notify_conversation_assigned(), on_conversation_assigned (+12 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.04
Nodes (76): EditAutomationPage(), load(), ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), AutomationBuilder(), addStepAt() (+68 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.29
Nodes (16): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+8 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.13
Nodes (20): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+12 more)

### Community 68 - "download.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.11
Nodes (15): ExecuteArgs, STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), reply() (+7 more)

### Community 70 - "types/index.ts"
Cohesion: 0.07
Nodes (27): t, templateStatusConfig, TemplateStatusDisplay, Account, ActivityLog, AssignConversationStepConfig, AutomationLogStatus, AutomationStep (+19 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.07
Nodes (51): GET(), POST(), t, GET(), ProfileRow, t, GET(), PATCH() (+43 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.14
Nodes (27): FlowEditorPage(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia(), View (+19 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (17): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+9 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.09
Nodes (22): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_contacts_account (+14 more)

### Community 77 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 78 - "app"
Cohesion: 0.09
Nodes (21): build, env_file, environment, healthcheck, ports, restart, NEXT_PUBLIC_APP_LOCALE, NEXT_PUBLIC_SITE_URL (+13 more)

### Community 79 - "updates"
Cohesion: 0.09
Nodes (21): dependency-type, update-types, dev-dependencies, supabase, types, dependency-name, day, interval (+13 more)

### Community 80 - "MessageTemplate"
Cohesion: 0.12
Nodes (16): NewRecipient, Step1Props, contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT (+8 more)

### Community 81 - "createInvoice"
Cohesion: 0.33
Nodes (11): clip(), createInvoice(), formatRupees(), BY_CODE, gstinCheckChar(), gstinStateCode(), GstState, gstStateName() (+3 more)

### Community 82 - "template-components.ts"
Cohesion: 0.18
Nodes (15): TemplateFormData, LibraryContent, buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload() (+7 more)

### Community 83 - "flow-builder.tsx"
Cohesion: 0.15
Nodes (17): AddNodeButton(), EntryPicker(), FlowBuilder(), KeywordsInput(), NodeConfigWithAdvanced(), CanvasAddNodeButton(), groupNodeTypesByCategory(), NODE_CATEGORIES (+9 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.14
Nodes (12): buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave(), handleTest(), keyPayload(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus (+4 more)

### Community 85 - "steps"
Cohesion: 0.10
Nodes (20): name, runs-on, steps, concurrency, cancel-in-progress, group, jobs, apply (+12 more)

### Community 86 - "compilerOptions"
Cohesion: 0.07
Nodes (29): LanguageSwitcher(), choose(), AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, writeLocaleCookie() (+21 more)

### Community 87 - "flows/validate.ts"
Cohesion: 0.18
Nodes (17): AUTO_ADVANCING_NODE_TYPES, MAX_AUTO_ADVANCING_CHAIN, findAutoAdvancingCycles(), successors(), visit(), FlowInput, longestAutoAdvancingChain(), lengthFrom() (+9 more)

### Community 88 - "devDependencies"
Cohesion: 0.10
Nodes (20): devDependencies, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/qrcode@^1.5.6, @types/react@^19 (+12 more)

### Community 89 - "overview.ts"
Cohesion: 0.08
Nodes (29): MessageVolumeCard(), Stat(), View, bucketDate(), busiestBucket(), busiestHours(), DashboardSummaryStats, DEFAULT_OVERVIEW_RANGE (+21 more)

### Community 90 - "template-header-handle.ts"
Cohesion: 0.15
Nodes (10): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), t, RFC-1918 (+2 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.15
Nodes (15): GET(), call(), h, TimedOutRunRow, decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF (+7 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (15): PATCH(), GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS (+7 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.11
Nodes (28): InboxPage(), InboxPageInner(), ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst() (+20 more)

### Community 96 - "health/route.ts"
Cohesion: 0.27
Nodes (9): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, MessagingLimit, parseMessagingLimit(), parseQualityRating() (+1 more)

### Community 97 - "Message"
Cohesion: 0.18
Nodes (10): ConversationItemProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, UseRealtimeOptions, ApiConversation, ApiMessage, serializeMessage() (+2 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.18
Nodes (20): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), POST() (+12 more)

### Community 101 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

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

### Community 116 - "translate.ts"
Cohesion: 0.11
Nodes (21): UsePresenceResult, themeState, buildHandoffSummary(), truncate(), Catalogue, getT(), loadCatalogue(), Translate (+13 more)

### Community 117 - "context.ts"
Cohesion: 0.20
Nodes (8): CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker(), toModelText(), VOICE_NOTE_PREFIX, aiContextMessageLimit()

### Community 118 - "message-thread.tsx"
Cohesion: 0.04
Nodes (85): AutomationCard(), ContactsPage(), handleBulkTag(), handleExportCsv(), EmptyState(), FlowsPage(), PipelinesPage(), AddButton() (+77 more)

### Community 119 - "dashboard-shell.tsx"
Cohesion: 0.20
Nodes (12): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+4 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "translate-request.ts"
Cohesion: 0.11
Nodes (18): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+10 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (16): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+8 more)

### Community 124 - "toApiErrorResponse"
Cohesion: 0.16
Nodes (24): GET(), POST(), GET(), PATCH(), POST(), GET(), GET(), fakeSupabase() (+16 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "decrypt"
Cohesion: 0.10
Nodes (29): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+21 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.17
Nodes (26): collectVariableSlots(), buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter (+18 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 130 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 131 - "roles.ts"
Cohesion: 0.40
Nodes (10): CanAction, ACCOUNT_ROLES, canDeleteAccount(), canEditSettings(), canManageMembers(), canSendMessages(), canTransferOwnership(), canViewOnly() (+2 more)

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

### Community 136 - "ai-usage.tsx"
Cohesion: 0.24
Nodes (10): AiUsageCard(), Stat(), UsageResponse, WINDOWS, CURRENCIES, CurrencyOption, DEFAULT_CURRENCY, formatCompactNumber() (+2 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.13
Nodes (27): engineSendInteractive(), engineSendInteractiveButtons(), engineSendInteractiveList(), engineSendMedia(), engineSendText(), attempt(), loadAccountMetaCredentials(), SendInput (+19 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 141 - "public.claim_referral"
Cohesion: 0.23
Nodes (5): credit_transactions, idx_credit_transactions_account_created, idx_credit_transactions_one_reward, public.account_credit_balance(), public.claim_referral()

### Community 142 - "Skeleton"
Cohesion: 0.29
Nodes (9): AttentionRow(), TileBody(), Tone, TONE_CLASS, Skeleton(), SkeletonCard(), useFormatDuration(), minutesBetween() (+1 more)

### Community 143 - "submit/route.ts"
Cohesion: 0.16
Nodes (15): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+7 more)

### Community 144 - "business-reaction.ts"
Cohesion: 0.20
Nodes (12): MessageBubbleProps, MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction() (+4 more)

### Community 145 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 146 - "vitest"
Cohesion: 0.06
Nodes (20): vitest, saveCustomFields(), handleContextMenu(), ROW, BuilderCall, createClient, makeClient(), CONTACT_PICKER_LIMIT (+12 more)

### Community 147 - "transcribe.ts"
Cohesion: 0.38
Nodes (9): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+1 more)

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 150 - "meta-send.test.ts"
Cohesion: 0.18
Nodes (7): engineSendTemplate(), BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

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
Cohesion: 0.21
Nodes (10): MediaLightboxProps, MediaFilenameInput, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem, MediaGalleryKind, NotifiableMessage (+2 more)

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "ListEditor"
Cohesion: 0.27
Nodes (6): add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "db.ts"
Cohesion: 0.11
Nodes (11): handleClearDemoAndConnect(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), DemoTransport, RealtimeListener, Transport (+3 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "DealForm"
Cohesion: 0.24
Nodes (5): DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue()

### Community 162 - "next"
Cohesion: 0.06
Nodes (38): nextConfig, SECURITY_HEADERS, withNextIntl, next, GET(), POST(), t, POST() (+30 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.19
Nodes (12): buildMediaPath(), MEDIA_MAX_BYTES, downloadMedia(), kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER, mirrorFileName(), mirrorInboundMedia() (+4 more)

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
Nodes (36): @supabase/supabase-js, maxDuration, POST(), mocks, checkDuplicate(), handleSubmit(), handleImport(), addContactTags() (+28 more)

### Community 171 - "tags/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params

### Community 177 - "invoices"
Cohesion: 0.33
Nodes (6): idx_invoices_account_created, idx_invoices_contact, idx_products_account_active, idx_products_account_sku, invoices, products

### Community 178 - "filename.ts"
Cohesion: 0.31
Nodes (12): clickAnchor(), downloadMediaMessage(), openInNewTab(), t, basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp() (+4 more)

### Community 203 - "flows/[id]/route.ts"
Cohesion: 0.44
Nodes (8): DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody, requireOwnership(), t, validateIfActive()

### Community 204 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 205 - "BuilderNode"
Cohesion: 0.23
Nodes (10): NodeData, NodeConfigFormProps, BuilderNode, applyEdgeConnection(), CanvasEdge, deriveCanvasEdges(), OutgoingSlot, outgoingSlots() (+2 more)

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
Cohesion: 0.31
Nodes (7): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), IMAGE_TEMPLATE

### Community 214 - "collectVariableSlots"
Cohesion: 0.50
Nodes (4): confirm(), handleOpenChange(), pickTemplate(), resetSelection()

### Community 215 - "PaymentLinkDialog"
Cohesion: 0.47
Nodes (6): PaymentLinkDialog(), handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 216 - "send-message.test.ts"
Cohesion: 0.25
Nodes (7): SendMessageParams, applyPendingMessageStatuses, CapturedWrites, expectSendError(), noDb(), sendTemplateMessage, TEMPLATE_ROW

### Community 218 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 219 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 220 - "icuSignature"
Cohesion: 0.61
Nodes (8): icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek(), readIdent(), skipWs()

### Community 222 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 223 - "proforma.ts"
Cohesion: 0.32
Nodes (5): AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), CreateInvoiceResult

### Community 224 - "reward.ts"
Cohesion: 0.43
Nodes (5): sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 227 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 228 - "icu-safety.test.ts"
Cohesion: 0.33
Nodes (5): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles()

### Community 229 - "cron-auth.ts"
Cohesion: 0.47
Nodes (3): authenticateCron(), CronAuthResult, safeEqual()

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1628 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `Button`, `template-manager.tsx`, `send-message.ts`, `getT`, `next`, `@supabase/supabase-js`, `whatsapp/config/route.ts`, `dashboard/page.tsx`, `create.ts`, `meta-api.ts`, `vision.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tag-write.ts`, `api-context.ts`, `flow-canvas.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `resolve-import-tags.ts`, `knowledge.ts`, `custom-business.ts`, `ai/types.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-source.ts`, `ssrf.ts`, `automations/new/page.tsx`, `package.json`, `webhook/route.test.ts`, `automation-builder.tsx`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `toErrorResponse`, `interactive.ts`, `flow-editor-state.tsx`, `template-webhook.ts`, `createInvoice`, `template-components.ts`, `flow-builder.tsx`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `overview.ts`, `template-header-handle.ts`, `usage/route.ts`, `flows/cron/route.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `Message`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `flows/[id]/route.test.ts`, `translate.ts`, `context.ts`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `toApiErrorResponse`, `decrypt`, `template-validators.ts`, `header-status-pills.tsx`, `proxy-response-headers.ts`, `roles.ts`, `ai-usage.tsx`, `use-unread-notifications.ts`, `flows/meta-send.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `submit/route.ts`, `business-reaction.ts`, `linkify-text.test.ts`, `transcribe.ts`, `flows/engine.test.ts`, `sync/route.ts`, `meta-send.test.ts`, `gallery.ts`, `error-screen.tsx`, `next`, `upload-media.ts`, `handoff-reply.ts`, `safety.ts`, `contacts.ts`, `tags/route.ts`, `filename.ts`, `create.test.ts`, `BuilderNode`, `contactSearchFilter`, `scopes.ts`, `page-bounds.ts`, `template-message-view.ts`, `PaymentLinkDialog`, `send-message.test.ts`, `stage-sync.ts`, `proforma.ts`, `reward.ts`, `icu-safety.test.ts`, `cron-auth.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-4180` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `header-status-pills.tsx`, `next`, `@supabase/supabase-js`, `createClient`, `types/index.ts`, `whatsapp/config/route.ts`, `dashboard/page.tsx`, `Skeleton`, `submit/route.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `sync/route.ts`, `cn`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `useAuth`, `db.ts`, `broadcast-core.ts`, `overview-header.tsx`, `whatsapp/route.ts`, `api-context.ts`, `Button`, `use-theme.tsx`, `contacts.ts`, `tags/route.ts`, `notifications/page.tsx`, `browser-notify.ts`, `dependencies`, `custom-business.ts`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `toErrorResponse`, `flow-editor-state.tsx`, `flows/[id]/route.ts`, `compilerOptions`, `usage/route.ts`, `flows/cron/route.ts`, `health/route.ts`, `invitations/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `billing/page.tsx`, `message-thread.tsx`, `dashboard-shell.tsx`, `translate-request.ts`, `decrypt`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `template-manager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08067226890756303 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `contacts.ts` to `Button`, `send-message.ts`, `next`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `dashboard/page.tsx`, `broadcast-delivery-lease.ts`, `create.ts`, `submit/route.ts`, `business-reaction.ts`, `@supabase/supabase-js`, `vitest`, `webhook/route.ts`, `broadcasts/[id]/page.tsx`, `useAuth`, `db.ts`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tag-write.ts`, `api-context.ts`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `knowledge.ts`, `ai/types.ts`, `package.json`, `toErrorResponse`, `template-webhook.ts`, `create.test.ts`, `send-message.test.ts`, `overview.ts`, `flows/cron/route.ts`, `callback.ts`, `proforma.ts`, `Message`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `context.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1024390243902439 - nodes in this community are weakly interconnected._
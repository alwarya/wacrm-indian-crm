# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 795 files · ~618,480 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 5021 nodes · 15439 edges · 227 communities (179 shown, 48 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c764865f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- message-bubble.tsx
- template-body.ts
- getT
- checkRateLimit
- roles.ts
- createClient
- createInvoice
- mcp-server/package.json
- whatsapp/config/route.ts
- template-manager.tsx
- queries.ts
- flow_runs
- builder-tree.test.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- notifications/page.tsx
- @supabase/supabase-js
- Changelog
- webhook/route.ts
- public.redeem_invitation
- flows/types.ts
- messages.test.ts
- create.ts
- messages.test.ts
- broadcasts/[id]/page.tsx
- trigger-meta.ts
- Endpoints
- db.ts
- broadcast-core.ts
- flow-canvas.tsx
- flows/engine.ts
- ssrf.ts
- whatsapp/route.ts
- tag-events.ts
- api-context.ts
- contacts
- dashboard/page.tsx
- conversations
- broadcasts
- use-theme.tsx
- business-reaction.ts
- invoice-settings.tsx
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- contact-detail-view.tsx
- dependencies
- resolve-import-tags.ts
- presence.ts
- pdf.ts
- custom-business.ts
- template-send-builder.ts
- template-gallery.tsx
- env
- peek-result.ts
- lead-sources-settings.tsx
- builder
- automations/new/page.tsx
- package.json
- profiles
- webhook/route.test.ts
- automation-builder.tsx
- billing/page.tsx
- use-broadcast-sending.ts
- download.ts
- automations/engine.test.ts
- types/index.ts
- DemoQueryBuilder
- toErrorResponse
- interactive-builder.tsx
- wa-identity.ts
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- react
- broadcast-recipient-webhook.ts
- template-components.ts
- transcribe.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- welcome-message-settings.tsx
- template-header-handle.test.ts
- usage/route.ts
- fallback.ts
- toApiErrorResponse
- callback.ts
- message-thread.tsx
- flows/cron/route.ts
- conversation-list.tsx
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- MessageTemplate
- integrations/page.tsx
- paged-query.ts
- broadcast-audience.test.ts
- ai_knowledge_chunks
- attributes
- compilerOptions
- filename.ts
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- broadcast-status.ts
- sidebar.tsx
- mode.ts
- message-composer.tsx
- dashboard-shell.tsx
- WACRM — Real WhatsApp Go-Live Checklist
- translate-request.ts
- run-integrity.test.ts
- Step2SelectAudience
- contacts.ts
- Product
- ai/config/route.ts
- template-validators.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- inbox-filters.ts
- DealForm
- phone-utils.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- next-intl
- proxy-response-headers.ts
- send-message.ts
- dispatch.test.ts
- broadcast-delivery-lease.ts
- public.claim_referral
- invoice-dialog.tsx
- contact/page.tsx
- template-message-view.ts
- use-unread-notifications.ts
- ContactsPage
- lucide-react
- flows/engine.test.ts
- submit/route.ts
- meta-send.test.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- create.test.ts
- contact_links
- InvitePage
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- parseContactCsv
- translate-request.ts
- upload-media.ts
- icuSignature
- Code of Conduct
- ref_node_crypto
- graphify-session-start.sh
- glama.json
- words.ts
- download.ts
- icu-safety.test.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- stage-sync.ts
- webhooks/route.ts
- postcss.config.mjs
- vercel.json
- flow-builder.tsx
- scopes.ts
- builder
- @dnd-kit/utilities
- linkifyjs@^4.4.0
- eslint.config.mjs
- cn
- pdf-lib
- handleExport
- tw-animate-css@^1.4.0
- @xyflow/react
- invite/page.tsx
- fetchBroadcasts
- festive-templates.ts
- icon.tsx
- toLineInput
- clsx
- linkify-text.test.ts
- contacts/route.test.ts
- builder
- BillingPage

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 192 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 150 edges
6. `next-intl` - 147 edges
7. `next` - 141 edges
8. `lucide-react` - 133 edges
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
- `MessageActionsProps` --references--> `Message`  [EXTRACTED]
  src/components/inbox/message-actions.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (227 total, 48 thin omitted)

### Community 0 - "Button"
Cohesion: 0.05
Nodes (111): sonner, AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER (+103 more)

### Community 1 - "message-bubble.tsx"
Cohesion: 0.27
Nodes (17): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+9 more)

### Community 2 - "template-body.ts"
Cohesion: 0.23
Nodes (8): baseLanguage(), renderTemplateBody(), ResolvedTemplate, pick(), templateBodyParams(), templateContentText(), assertMessageTemplate(), isMessageTemplate()

### Community 3 - "getT"
Cohesion: 0.12
Nodes (32): aiRequestTimeoutMs(), MAX_OUTPUT_TOKENS, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+24 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.05
Nodes (78): RFC-6585, DELETE(), PATCH(), rpcErrorToResponse(), t, looksLikeUuid(), POST(), rpcErrorToResponse() (+70 more)

### Community 5 - "roles.ts"
Cohesion: 0.26
Nodes (17): GET(), ProfileRow, t, AuthProvider(), sleep(), CanAction, useCan(), ACCOUNT_ROLES (+9 more)

### Community 6 - "createClient"
Cohesion: 0.06
Nodes (52): FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), steps, categoryColors, Step1ChooseTemplate(), fetchTemplates() (+44 more)

### Community 7 - "createInvoice"
Cohesion: 0.19
Nodes (16): AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), clip(), createInvoice(), CreateInvoiceResult, formatRupees() (+8 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.06
Nodes (55): GET(), t, GET(), POST(), requireUser(), t, GET(), t (+47 more)

### Community 10 - "template-manager.tsx"
Cohesion: 0.05
Nodes (61): TemplatesPage(), AiUsageCard(), Stat(), UsageResponse, WINDOWS, contactFields, isMediaHeaderType(), isValidHttpUrl() (+53 more)

### Community 11 - "queries.ts"
Cohesion: 0.31
Nodes (6): groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB, loadActivity()

### Community 12 - "flow_runs"
Cohesion: 0.17
Nodes (17): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+9 more)

### Community 13 - "builder-tree.test.ts"
Cohesion: 0.11
Nodes (23): AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt(), save(), updateStep(), newStepId(), ResourcesProvider() (+15 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.03
Nodes (61): nextConfig, SECURITY_HEADERS, withNextIntl, vitest, CACHE_HEADERS, EMPTY, GET(), reply() (+53 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 17 - "notifications/page.tsx"
Cohesion: 0.09
Nodes (24): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+16 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.05
Nodes (74): @supabase/supabase-js, POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs (+66 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.12
Nodes (26): ExtractedInbound, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+18 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.10
Nodes (35): accounts, api_keys, api_keys_account_id_idx, api_keys_key_hash_idx, webhook_endpoints, webhook_endpoints_account_id_idx, ai_configs, ai_configs_updated_at (+27 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.16
Nodes (11): Catalogue, IcuParseError, loadCatalogue(), loadKeys(), loadLeaves(), walk(), MESSAGES_DIR, PARTIAL_LOCALES (+3 more)

### Community 24 - "create.ts"
Cohesion: 0.20
Nodes (15): AccountRow, CreateInvoiceInput, INVOICE_BUCKET, computeInvoice(), InvoiceInputError, InvoiceKind, InvoiceLine, InvoiceLineInput (+7 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.13
Nodes (7): migrations, migrationsDir, migrations, migrationsDir, tablesWithoutDomainData, refreshedCookies, ROTATED

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.17
Nodes (22): RFC-4180, BroadcastDetailPage(), handleDelete(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES, StatCard(), StatCardProps (+14 more)

### Community 27 - "trigger-meta.ts"
Cohesion: 0.10
Nodes (21): AutomationLogsPage(), load(), StatusBadge(), StepRow(), InteractiveReplyConfig(), KeywordMatchConfig(), TriggerCard(), FALLBACK_STEP_LABELS (+13 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.16
Nodes (23): dynamic, GET(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated() (+15 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (27): maxDuration, POST(), BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams, CreatedBroadcastPlan (+19 more)

### Community 31 - "flow-canvas.tsx"
Cohesion: 0.07
Nodes (37): ContactDetailView(), copyPhone(), saveCustomFields(), saveDetails(), ADD_NODE_TYPES, FlowCanvasInner(), NODE_TYPES, NodeData (+29 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (31): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+23 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, dispatchWebhookEvent(), EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure() (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.14
Nodes (17): applyDemoStatusUpdates(), extractInboundMessages(), GET(), maxDuration, h, stopBody, POST(), getDemoDb() (+9 more)

### Community 35 - "tag-events.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (23): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+15 more)

### Community 37 - "contacts"
Cohesion: 0.10
Nodes (39): contact_custom_values, contact_notes, contact_tags, contacts, custom_fields, deals, idx_contact_tags_contact, idx_contact_tags_tag (+31 more)

### Community 38 - "dashboard/page.tsx"
Cohesion: 0.04
Nodes (108): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+100 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (27): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+19 more)

### Community 40 - "broadcasts"
Cohesion: 0.12
Nodes (20): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+12 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "business-reaction.ts"
Cohesion: 0.20
Nodes (12): MessageBubbleProps, MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction() (+4 more)

### Community 43 - "invoice-settings.tsx"
Cohesion: 0.14
Nodes (16): BLANK_FORM, Details, EMPTY_DETAILS, fetchProducts(), Field(), formatPrice(), formFromProduct(), InvoiceSettings() (+8 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.13
Nodes (27): BrowserNotificationsListener(), onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_CHANGE_EVENT, BROWSER_NOTIFY_STORAGE_KEY (+19 more)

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

### Community 49 - "contact-detail-view.tsx"
Cohesion: 0.07
Nodes (45): @dnd-kit/core, ContactDetailViewProps, KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS (+37 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 52 - "presence.ts"
Cohesion: 0.18
Nodes (13): PRESENCE_DOT_CLASS, PresenceDot(), UsePresenceResult, formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel() (+5 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (16): INVOICE_KIND_TITLES, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty() (+8 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "template-send-builder.ts"
Cohesion: 0.24
Nodes (12): collectVariableSlots(), buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter (+4 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.16
Nodes (21): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateCover(), TemplateGallery(), useLibraryTemplate() (+13 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.13
Nodes (15): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult() (+7 more)

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.23
Nodes (11): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+3 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.15
Nodes (23): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+15 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (22): author, bugs, url, @dagrejs/dagre@^3.1.3, qrcode@^1.5.4, react-dom@19.2.4, description, engines (+14 more)

### Community 63 - "profiles"
Cohesion: 0.11
Nodes (21): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned() (+13 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (17): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+9 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.10
Nodes (37): EditAutomationPage(), load(), ADDABLE_STEPS, AddButton(), AgentSelect(), ApiStep, asInteractive(), blankConfig() (+29 more)

### Community 66 - "billing/page.tsx"
Cohesion: 0.19
Nodes (17): BillingSummary, PLAN_RANK, TABS, metadata, PricingPage(), CREDIT_PACKS, PricedItem, PurchasableItem (+9 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.15
Nodes (18): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+10 more)

### Community 68 - "download.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.09
Nodes (26): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), matchesWholeWord(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply() (+18 more)

### Community 70 - "types/index.ts"
Cohesion: 0.05
Nodes (60): RequireRoleProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, appendResults(), AwaitingReplyInput (+52 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.05
Nodes (87): next, DELETE(), t, GET(), POST(), t, DELETE(), t (+79 more)

### Community 73 - "interactive-builder.tsx"
Cohesion: 0.07
Nodes (37): slugify(), MessageComposerProps, blankButtonsPayload(), blankListPayload(), ButtonsEditor(), add(), Field(), InteractiveBuilder() (+29 more)

### Community 74 - "wa-identity.ts"
Cohesion: 0.22
Nodes (12): cleanBsuid(), cleanUsername(), hasUsableIdentity(), identityDisplayName(), isBusinessScopedUserId(), resolveInboundIdentity(), LEGACY_CONTACT, USERNAME_ONLY_CONTACT (+4 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (17): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+9 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.10
Nodes (20): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_contacts_account (+12 more)

### Community 77 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 78 - "app"
Cohesion: 0.09
Nodes (21): build, env_file, environment, healthcheck, ports, restart, NEXT_PUBLIC_APP_LOCALE, NEXT_PUBLIC_SITE_URL (+13 more)

### Community 79 - "updates"
Cohesion: 0.09
Nodes (21): dependency-type, update-types, dev-dependencies, supabase, types, dependency-name, day, interval (+13 more)

### Community 80 - "react"
Cohesion: 0.09
Nodes (23): react, Tab, ContactsGettingStarted(), CardDef, CARDS, AiConfig(), buildBody(), embeddingsKeyPayload() (+15 more)

### Community 81 - "broadcast-recipient-webhook.ts"
Cohesion: 0.19
Nodes (12): isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), flagBroadcastReply(), isReplyAttributable(), LatestBroadcastRecipient, RecipientStatusEvent (+4 more)

### Community 82 - "template-components.ts"
Cohesion: 0.21
Nodes (13): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+5 more)

### Community 83 - "transcribe.ts"
Cohesion: 0.38
Nodes (9): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+1 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.17
Nodes (12): AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton(), handleRemove(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus, fetchAiAccountStatus() (+4 more)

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

### Community 89 - "welcome-message-settings.tsx"
Cohesion: 0.27
Nodes (11): AutomationRow, demoIndustry(), WelcomeMessageSettings(), applyPreset(), decodeCustomDemoConfig(), previewWelcome(), W, WELCOME_LANGS (+3 more)

### Community 90 - "template-header-handle.test.ts"
Cohesion: 0.18
Nodes (11): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), ensureMediaHeaderHandle(), t (+3 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "fallback.ts"
Cohesion: 0.23
Nodes (10): decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF, checkRunTimeout(), RunTimeoutCheck, NOW, DEFAULT_FALLBACK_POLICY (+2 more)

### Community 93 - "toApiErrorResponse"
Cohesion: 0.24
Nodes (19): GET(), GET(), PATCH(), POST(), GET(), params, GET(), POST() (+11 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.08
Nodes (40): InboxPage(), InboxPageInner(), AiLastOutcome(), ConversationItemProps, formatDateSeparator(), groupMessagesByDate(), MessageThread(), MessageThreadProps (+32 more)

### Community 96 - "flows/cron/route.ts"
Cohesion: 0.23
Nodes (7): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual()

### Community 97 - "conversation-list.tsx"
Cohesion: 0.12
Nodes (22): ContactWithTags, ContactSidebarProps, ConversationItem(), ConversationList(), ConversationListProps, STATUS_COLORS, DropdownMenuCheckboxItem(), ScrollArea() (+14 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.13
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.27
Nodes (13): getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS, GeneratedToken (+5 more)

### Community 101 - "MessageTemplate"
Cohesion: 0.17
Nodes (13): NewRecipient, AutomationResources, Step1Props, Step2Props, Step3Props, Step4Props, TemplatePickerProps, TemplateFormData (+5 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "broadcast-audience.test.ts"
Cohesion: 0.32
Nodes (5): contacts(), Request, Row, tagRows(), uuid()

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (14): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at (+6 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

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
Cohesion: 0.30
Nodes (13): countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds(), fetchExcludedIds(), fetchOptedOutContactIds() (+5 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "broadcast-status.ts"
Cohesion: 0.26
Nodes (11): allowedPredecessors(), broadcastStatusConfig, getBroadcastStatus(), getRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+3 more)

### Community 116 - "sidebar.tsx"
Cohesion: 0.20
Nodes (12): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+4 more)

### Community 117 - "mode.ts"
Cohesion: 0.19
Nodes (14): DELETE(), POST(), POST(), resetDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+6 more)

### Community 118 - "message-composer.tsx"
Cohesion: 0.08
Nodes (43): AutomationCard(), AddNodeButton(), CanvasAddNodeButton(), ContactSidebar(), toggleBlock(), CHAT_MEDIA_BUCKET, ComposerMediaKind, formatDuration() (+35 more)

### Community 119 - "dashboard-shell.tsx"
Cohesion: 0.21
Nodes (11): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), LowCreditBanner(), CRUMBS, PageHeaderBar() (+3 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "translate-request.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.13
Nodes (13): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), AudienceType, countOptedOutContacts(), CustomFieldFilter (+5 more)

### Community 124 - "contacts.ts"
Cohesion: 0.14
Nodes (20): mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError, ContactInput, findOrCreateContact(), RawTagJoin (+12 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "ai/config/route.ts"
Cohesion: 0.09
Nodes (30): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+22 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.37
Nodes (14): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, baseValid, validateBody() (+6 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "inbox-filters.ts"
Cohesion: 0.31
Nodes (11): applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead(), isWindowClosing(), parseInboxFilter() (+3 more)

### Community 130 - "DealForm"
Cohesion: 0.24
Nodes (5): DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue()

### Community 131 - "phone-utils.ts"
Cohesion: 0.16
Nodes (19): checkDuplicate(), ExistingContact, findExistingContact(), isExactMatch(), isUniqueViolation(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+11 more)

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

### Community 136 - "next-intl"
Cohesion: 0.06
Nodes (53): next-intl, NotificationsPage(), TYPE_ICON, ProjectsPage(), SettingsPage(), SettingsPageInner(), RequireRole(), LockedFeatureCard() (+45 more)

### Community 137 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 138 - "send-message.ts"
Cohesion: 0.06
Nodes (64): DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody, requireOwnership(), t, validateIfActive() (+56 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 141 - "public.claim_referral"
Cohesion: 0.10
Nodes (21): credit_transactions, idx_credit_transactions_account_created, idx_credit_transactions_one_reward, public.account_credit_balance(), public.claim_referral(), public.claim_referral(), public.credit_referral_on_whatsapp_connect(), public.grant_referral_reward() (+13 more)

### Community 142 - "invoice-dialog.tsx"
Cohesion: 0.16
Nodes (11): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+3 more)

### Community 143 - "contact/page.tsx"
Cohesion: 0.19
Nodes (18): AuthLayout(), metadata, ContactPage(), metadata, LegalLayout(), metadata, PrivacyPage(), metadata (+10 more)

### Community 144 - "template-message-view.ts"
Cohesion: 0.33
Nodes (6): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, IMAGE_TEMPLATE

### Community 145 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 146 - "ContactsPage"
Cohesion: 0.11
Nodes (9): ContactsPage(), handleBulkTag(), handleExportCsv(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag() (+1 more)

### Community 147 - "lucide-react"
Cohesion: 0.07
Nodes (29): @base-ui/react, lucide-react, InviteRole, RolePage(), ROLES, STEPS, Turn, STEPS (+21 more)

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.14
Nodes (13): engineSendInteractive(), isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h (+5 more)

### Community 149 - "submit/route.ts"
Cohesion: 0.08
Nodes (30): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+22 more)

### Community 150 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 154 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.11
Nodes (12): handleClearDemoAndConnect(), disableDemoModeBrowser(), getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), DemoTransport, RealtimeListener, Transport (+4 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "parseContactCsv"
Cohesion: 0.39
Nodes (6): handleFileChange(), parseContactCsv(), ParseContactCsvResult, parseCsvLine(), ParsedContactRow, parseTagCell()

### Community 162 - "translate-request.ts"
Cohesion: 0.08
Nodes (30): isAppLocale(), buildHandoffSummary(), truncate(), nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation() (+22 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.16
Nodes (15): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, UploadAccountMediaResult, downloadMedia(), kindForMime(), MIRROR_BUCKET (+7 more)

### Community 164 - "icuSignature"
Cohesion: 0.61
Nodes (8): icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek(), readIdent(), skipWs()

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 166 - "ref_node_crypto"
Cohesion: 0.39
Nodes (5): GET(), parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 169 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 170 - "download.ts"
Cohesion: 0.80
Nodes (4): clickAnchor(), downloadMediaMessage(), openInNewTab(), t

### Community 171 - "icu-safety.test.ts"
Cohesion: 0.33
Nodes (5): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles()

### Community 177 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 178 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (14): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+6 more)

### Community 203 - "flow-builder.tsx"
Cohesion: 0.10
Nodes (46): FlowEditorPage(), EntryPicker(), FlowBuilder(), NodeCard(), NodeConfigWithAdvanced(), FlowCanvas(), FlowNodeCard(), slotColor() (+38 more)

### Community 204 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 208 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 209 - "cn"
Cohesion: 0.07
Nodes (38): AgentsPage(), AiPlayground(), handleKeyDown(), send(), NEW_ITEMS, OverviewHeader(), partOfDay(), WhatsAppHealthChip() (+30 more)

### Community 214 - "handleExport"
Cohesion: 0.50
Nodes (3): handleExport(), downloadBlob(), toCsv()

### Community 217 - "invite/page.tsx"
Cohesion: 0.30
Nodes (7): ReferralSummary, sql, sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 218 - "fetchBroadcasts"
Cohesion: 0.67
Nodes (4): fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling()

### Community 220 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 223 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 232 - "BillingPage"
Cohesion: 0.14
Nodes (10): BillingPage(), buy(), PaymentsTable(), CheckoutError, CheckoutOutcome, loadScript(), payWithRazorpay(), RazorpayInstance (+2 more)

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890`, `RFC-1918` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1649 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `meta-api.ts` to `Button`, `template-body.ts`, `getT`, `checkRateLimit`, `roles.ts`, `createClient`, `createInvoice`, `whatsapp/config/route.ts`, `queries.ts`, `builder-tree.test.ts`, `vision.ts`, `notifications/page.tsx`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `create.ts`, `messages.test.ts`, `broadcast-core.ts`, `flow-canvas.tsx`, `ssrf.ts`, `whatsapp/route.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `contact-detail-view.tsx`, `resolve-import-tags.ts`, `presence.ts`, `custom-business.ts`, `template-send-builder.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `automations/new/page.tsx`, `package.json`, `webhook/route.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `toErrorResponse`, `interactive-builder.tsx`, `wa-identity.ts`, `template-webhook.ts`, `broadcast-recipient-webhook.ts`, `template-components.ts`, `transcribe.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `welcome-message-settings.tsx`, `template-header-handle.test.ts`, `usage/route.ts`, `fallback.ts`, `toApiErrorResponse`, `callback.ts`, `message-thread.tsx`, `flows/cron/route.ts`, `conversation-list.tsx`, `invitations/route.ts`, `paged-query.ts`, `broadcast-audience.test.ts`, `filename.ts`, `flows/[id]/route.test.ts`, `broadcast-status.ts`, `sidebar.tsx`, `message-composer.tsx`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `contacts.ts`, `ai/config/route.ts`, `template-validators.ts`, `inbox-filters.ts`, `phone-utils.ts`, `proxy-response-headers.ts`, `send-message.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `template-message-view.ts`, `use-unread-notifications.ts`, `flows/engine.test.ts`, `submit/route.ts`, `meta-send.test.ts`, `create.test.ts`, `error-screen.tsx`, `parseContactCsv`, `translate-request.ts`, `upload-media.ts`, `ref_node_crypto`, `icu-safety.test.ts`, `stage-sync.ts`, `webhooks/route.ts`, `flow-builder.tsx`, `scopes.ts`, `cn`, `invite/page.tsx`, `linkify-text.test.ts`, `contacts/route.test.ts`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6052` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.04708227896633694 - nodes in this community are weakly interconnected._
- **Why does `next` connect `toErrorResponse` to `Button`, `checkRateLimit`, `roles.ts`, `createClient`, `next-intl`, `whatsapp/config/route.ts`, `send-message.ts`, `invoice-dialog.tsx`, `meta-api.ts`, `contact/page.tsx`, `notifications/page.tsx`, `@supabase/supabase-js`, `webhook/route.ts`, `submit/route.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `trigger-meta.ts`, `db.ts`, `broadcast-core.ts`, `whatsapp/route.ts`, `tag-events.ts`, `api-context.ts`, `translate-request.ts`, `dashboard/page.tsx`, `use-theme.tsx`, `browser-notify.ts`, `contact-detail-view.tsx`, `dependencies`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `billing/page.tsx`, `automations/engine.test.ts`, `flow-builder.tsx`, `react`, `cn`, `usage/route.ts`, `icon.tsx`, `toApiErrorResponse`, `message-thread.tsx`, `flows/cron/route.ts`, `invitations/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `mode.ts`, `message-composer.tsx`, `dashboard-shell.tsx`, `ai/config/route.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `getT` be split into smaller, more focused modules?**
  _Cohesion score 0.1191919191919192 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `@supabase/supabase-js` to `Button`, `template-body.ts`, `phone-utils.ts`, `checkRateLimit`, `createInvoice`, `next-intl`, `whatsapp/config/route.ts`, `send-message.ts`, `queries.ts`, `broadcast-delivery-lease.ts`, `webhook/route.ts`, `submit/route.ts`, `create.ts`, `create.test.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `package.json`, `toErrorResponse`, `template-webhook.ts`, `broadcast-recipient-webhook.ts`, `fallback.ts`, `callback.ts`, `paged-query.ts`, `broadcast-audience.test.ts`, `broadcast-audience.ts`, `contacts.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `checkRateLimit` be split into smaller, more focused modules?**
  _Cohesion score 0.045929798356982826 - nodes in this community are weakly interconnected._
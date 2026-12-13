# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 794 files · ~616,641 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 5017 nodes · 15412 edges · 233 communities (186 shown, 47 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `68c3388b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- message-bubble.tsx
- send-message.ts
- getT
- checkRateLimit
- automations/[id]/route.ts
- StartMyDayModal
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- template-manager.tsx
- translate.ts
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
- role/page.tsx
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
- steps-tree.ts
- browser-notify.ts
- message-status-sync.ts
- 5. Screen Specs - Copy These Layouts
- pagination.ts
- bar-chart.tsx
- useAuth
- dependencies
- resolve-import-tags.ts
- knowledge/[id]/route.ts
- create.ts
- custom-business.ts
- ai/types.ts
- template-gallery.tsx
- env
- peek-result.ts
- lead-sources-settings.tsx
- sync/route.ts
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
- interactive.ts
- wa-identity.ts
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- AiConfig
- time-of-day.ts
- template-components.ts
- transcribe.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- tags/route.ts
- template-header-handle.test.ts
- usage/route.ts
- flows/cron/route.ts
- toApiErrorResponse
- callback.ts
- message-thread.tsx
- health/route.ts
- conversation-list.tsx
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- blankButtonsPayload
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
- broadcasts/new/page.tsx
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
- header-status-pills.tsx
- business-settings.tsx
- phone-utils.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- Button
- proxy-response-headers.ts
- flows/meta-send.ts
- dispatch.test.ts
- broadcast-delivery-lease.ts
- public.claim_referral
- invoice-dialog.tsx
- contact/page.tsx
- template-message-view.ts
- AutomationTriggerType
- ContactDetailView
- account-access-alert.tsx
- flows/engine.test.ts
- submit/route.ts
- StepEditor
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- gallery.ts
- contact_links
- ListEditor
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- settings-sections.ts
- translate-request.ts
- upload-media.ts
- locales.ts
- Code of Conduct
- ref_node_crypto
- graphify-session-start.sh
- glama.json
- safety.ts
- send-message.test.ts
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
- @dagrejs/dagre
- @dnd-kit/utilities
- linkifyjs@^4.4.0
- eslint.config.mjs
- ContactsPage
- pdf-lib
- contactSearchFilter
- tw-animate-css@^1.4.0
- @xyflow/react
- invite/page.tsx
- logs/page.tsx
- next.config.ts
- icon.tsx
- resource-cards.tsx
- account.test.ts
- linkify-text.test.ts
- document-click.ts
- reply-target.ts
- resetDemoDb
- contacts/route.test.ts
- builder
- contact-picker.ts
- assignment.ts
- join/layout.tsx
- RazorpayInstance

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 192 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 150 edges
6. `next-intl` - 145 edges
7. `next` - 141 edges
8. `lucide-react` - 132 edges
9. `useAuth()` - 112 edges
10. `Input()` - 109 edges

## Surprising Connections (you probably didn't know these)
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `public.account_plan()` --reads_from--> `accounts`  [EXTRACTED]
  supabase/migrations/076_credit_metering_trial.sql → supabase/migrations/017_account_sharing.sql

## Import Cycles
- None detected.

## Communities (233 total, 47 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (118): lucide-react, next-intl, react, sonner, AutomationsPage(), confirmDelete(), duplicate(), load() (+110 more)

### Community 1 - "message-bubble.tsx"
Cohesion: 0.21
Nodes (20): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+12 more)

### Community 2 - "send-message.ts"
Cohesion: 0.10
Nodes (28): Step1Props, Step3Props, handleSendSorryOffer(), TemplatePickerProps, interactivePayloadPreviewText(), MEDIA_KINDS, SendMessageResult, sendMessageToConversation() (+20 more)

### Community 3 - "getT"
Cohesion: 0.13
Nodes (30): MAX_OUTPUT_TOKENS, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, AnthropicResponse, generateAnthropic() (+22 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.07
Nodes (53): RFC-6585, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse(), t, looksLikeUuid() (+45 more)

### Community 5 - "automations/[id]/route.ts"
Cohesion: 0.19
Nodes (17): DELETE(), GET(), PATCH(), t, chain(), h, params, loadStepsTree() (+9 more)

### Community 6 - "StartMyDayModal"
Cohesion: 0.19
Nodes (13): buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), MorningCockpitProps, StaffRankEntry, FollowUpStoryItem, resolveFollowUpTargets(), StartMyDayModal() (+5 more)

### Community 7 - "types/index.ts"
Cohesion: 0.12
Nodes (42): GET(), POST(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), ExecuteArgs (+34 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (42): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+34 more)

### Community 10 - "template-manager.tsx"
Cohesion: 0.04
Nodes (64): TemplatesPage(), AiUsageCard(), Stat(), UsageResponse, WINDOWS, contactFields, isMediaHeaderType(), isValidHttpUrl() (+56 more)

### Community 11 - "translate.ts"
Cohesion: 0.14
Nodes (14): groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB, loadActivity(), Catalogue, getT() (+6 more)

### Community 12 - "flow_runs"
Cohesion: 0.17
Nodes (17): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+9 more)

### Community 13 - "builder-tree.test.ts"
Cohesion: 0.17
Nodes (13): deleteStepAt(), moveStepAt(), updateStep(), atPath(), childPath(), mapAtPath(), moveAt(), removeAt() (+5 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (52): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+44 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 17 - "notifications/page.tsx"
Cohesion: 0.10
Nodes (25): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+17 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.08
Nodes (41): @supabase/supabase-js, POST(), t, POST(), t, AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+33 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.13
Nodes (24): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), handleReaction() (+16 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.10
Nodes (35): accounts, api_keys, api_keys_account_id_idx, api_keys_key_hash_idx, webhook_endpoints, webhook_endpoints_account_id_idx, ai_configs, ai_configs_updated_at (+27 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "role/page.tsx"
Cohesion: 0.25
Nodes (4): InviteRole, RolePage(), ROLES, STEPS

### Community 25 - "messages.test.ts"
Cohesion: 0.09
Nodes (12): vitest, catalogueCardText(), handlePick(), migrations, migrationsDir, migrations, migrationsDir, tablesWithoutDomainData (+4 more)

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.05
Nodes (67): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+59 more)

### Community 27 - "trigger-meta.ts"
Cohesion: 0.12
Nodes (15): InteractiveReplyConfig(), KeywordMatchConfig(), TagSelect(), TriggerCard(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, isKnownTrigger() (+7 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.17
Nodes (22): dynamic, GET(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated() (+14 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (31): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+23 more)

### Community 31 - "flow-canvas.tsx"
Cohesion: 0.08
Nodes (34): ADD_NODE_TYPES, FlowCanvas(), FlowCanvasInner(), NODE_TYPES, NodeData, NodeEditSheet(), DealForm(), applyQuickFollowup() (+26 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.14
Nodes (18): applyDemoStatusUpdates(), extractInboundMessages(), GET(), maxDuration, h, stopBody, POST(), getDemoDb() (+10 more)

### Community 35 - "tag-events.ts"
Cohesion: 0.16
Nodes (16): AutomationContext, getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, addContactTagAndDispatch(), AddContactTagAndDispatchInput, AddContactTagResult, base, mocks (+8 more)

### Community 36 - "api-context.ts"
Cohesion: 0.12
Nodes (26): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+18 more)

### Community 37 - "contacts"
Cohesion: 0.10
Nodes (39): contact_custom_values, contact_notes, contact_tags, contacts, custom_fields, deals, idx_contact_tags_contact, idx_contact_tags_tag (+31 more)

### Community 38 - "dashboard/page.tsx"
Cohesion: 0.03
Nodes (128): @base-ui/react, AgentsPage(), Tab, DashboardPage(), DashboardPageInner(), AiPlayground(), handleKeyDown(), send() (+120 more)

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
Cohesion: 0.23
Nodes (10): MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW, reactionsDb() (+2 more)

### Community 43 - "steps-tree.ts"
Cohesion: 0.19
Nodes (12): BuilderStepInput, BuilderStepNode, DbStep, flattenSteps(), walk(), InsertRow, insertSteps(), seedsToTree() (+4 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.13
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

### Community 49 - "useAuth"
Cohesion: 0.04
Nodes (83): ProjectsPage(), RequireRole(), LockedFeatureCard(), ContactDetailViewProps, AiLastOutcome(), AiThreadBanner(), AiThreadBannerProps, Banner() (+75 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.11
Nodes (16): handleImport(), assignImportedContactTags(), ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult (+8 more)

### Community 52 - "knowledge/[id]/route.ts"
Cohesion: 0.12
Nodes (21): DELETE(), GET(), Params, PATCH(), t, describeError(), POST(), t (+13 more)

### Community 53 - "create.ts"
Cohesion: 0.05
Nodes (61): AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), AccountRow, clip(), createInvoice(), CreateInvoiceInput (+53 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.12
Nodes (27): POST(), BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo() (+19 more)

### Community 55 - "ai/types.ts"
Cohesion: 0.08
Nodes (30): ARGS, h, CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker(), toModelText() (+22 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.11
Nodes (29): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateCover(), TemplateGallery(), useLibraryTemplate() (+21 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.16
Nodes (16): ExtractedInbound, WhatsAppMessage, copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes() (+8 more)

### Community 60 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.22
Nodes (14): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, AUTOMATION_TEMPLATES, AutomationTemplateDefinition (+6 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (22): author, bugs, url, @dnd-kit/core@^6.3.1, qrcode@^1.5.4, react-dom@19.2.4, description, engines (+14 more)

### Community 63 - "profiles"
Cohesion: 0.11
Nodes (21): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned() (+13 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (17): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+9 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.14
Nodes (20): ADDABLE_STEPS, ApiStep, asInteractive(), save(), BranchColumn(), ConditionBranches(), PipelineOption, PipelineStageOption (+12 more)

### Community 66 - "billing/page.tsx"
Cohesion: 0.09
Nodes (29): BillingSummary, PaymentRow, BillingPage(), buy(), PaymentsTable(), PLAN_RANK, TABS, metadata (+21 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.13
Nodes (20): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+12 more)

### Community 68 - "download.ts"
Cohesion: 0.16
Nodes (18): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+10 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.13
Nodes (12): STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), resolve(), step() (+4 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (35): RequireRoleProps, QuickReplyPickerProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, Account (+27 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.07
Nodes (57): next, GET(), POST(), t, DELETE(), t, GET(), GET() (+49 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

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

### Community 80 - "AiConfig"
Cohesion: 0.20
Nodes (11): AutomationResources, AiConfig(), buildBody(), embeddingsKeyPayload(), handleSave(), handleTest(), keyPayload(), fetchAccountMembers() (+3 more)

### Community 81 - "time-of-day.ts"
Cohesion: 0.32
Nodes (10): set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE, listTimeZones(), minutesInTimeZone() (+2 more)

### Community 82 - "template-components.ts"
Cohesion: 0.18
Nodes (15): TemplateFormData, LibraryContent, buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload() (+7 more)

### Community 83 - "transcribe.ts"
Cohesion: 0.31
Nodes (11): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+3 more)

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

### Community 89 - "tags/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params

### Community 90 - "template-header-handle.test.ts"
Cohesion: 0.15
Nodes (10): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), t, RFC-1918 (+2 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 93 - "toApiErrorResponse"
Cohesion: 0.26
Nodes (14): GET(), POST(), GET(), GET(), params, POST(), mocks, DELETE() (+6 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.21
Nodes (16): InboxPage(), InboxPageInner(), parseInboxFilter(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp() (+8 more)

### Community 96 - "health/route.ts"
Cohesion: 0.25
Nodes (10): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, getPhoneNumberHealth(), MessagingLimit, parseMessagingLimit() (+2 more)

### Community 97 - "conversation-list.tsx"
Cohesion: 0.12
Nodes (25): ConversationItem(), ConversationItemProps, ConversationListProps, STATUS_COLORS, MessageThreadProps, ContactFilters, CONVERSATION_SELECT, matchesContactFilters() (+17 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.13
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.18
Nodes (20): getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, BroadcastResult, POST(), t (+12 more)

### Community 101 - "blankButtonsPayload"
Cohesion: 0.18
Nodes (12): addStepAt(), blankConfig(), cid(), newStepId(), toStepConfig(), blankButtonsPayload(), blankListPayload(), switchKind() (+4 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "broadcast-audience.test.ts"
Cohesion: 0.20
Nodes (9): Step2Props, Step4Props, BroadcastPayload, AudienceConfig, contacts(), Request, Row, tagRows() (+1 more)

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
Cohesion: 0.27
Nodes (14): AudienceType, countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds(), fetchExcludedIds() (+6 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "broadcasts/new/page.tsx"
Cohesion: 0.24
Nodes (8): FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), steps, categoryColors, Step1ChooseTemplate(), fetchTemplates()

### Community 116 - "sidebar.tsx"
Cohesion: 0.27
Nodes (9): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+1 more)

### Community 117 - "mode.ts"
Cohesion: 0.15
Nodes (20): handleClearDemoAndConnect(), supabaseAdmin(), record(), DEMO_ADMIN_ID, DEMO_AGENT_ID, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+12 more)

### Community 118 - "message-composer.tsx"
Cohesion: 0.10
Nodes (41): AutomationCard(), AddButton(), AddNodeButton(), CanvasAddNodeButton(), ContactSidebar(), toggleBlock(), ContactSidebarProps, ConversationList() (+33 more)

### Community 119 - "dashboard-shell.tsx"
Cohesion: 0.23
Nodes (11): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), LowCreditBanner(), CRUMBS, PageHeaderBar() (+3 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "translate-request.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (17): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+9 more)

### Community 124 - "contacts.ts"
Cohesion: 0.17
Nodes (18): maxDuration, PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+10 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "ai/config/route.ts"
Cohesion: 0.10
Nodes (28): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+20 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.17
Nodes (25): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+17 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 130 - "business-settings.tsx"
Cohesion: 0.47
Nodes (6): PaymentLinkDialog(), handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 131 - "phone-utils.ts"
Cohesion: 0.16
Nodes (18): checkDuplicate(), ExistingContact, findExistingContact(), isExactMatch(), isUniqueViolation(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+10 more)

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

### Community 136 - "Button"
Cohesion: 0.05
Nodes (93): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+85 more)

### Community 137 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.08
Nodes (41): MessageComposerProps, InteractiveBuilderProps, DraftState, engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput, SendInteractiveArgs (+33 more)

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
Cohesion: 0.13
Nodes (15): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+7 more)

### Community 143 - "contact/page.tsx"
Cohesion: 0.19
Nodes (17): AuthLayout(), metadata, ContactPage(), metadata, LegalLayout(), metadata, PrivacyPage(), metadata (+9 more)

### Community 144 - "template-message-view.ts"
Cohesion: 0.29
Nodes (8): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), templateNamesInMessages(), IMAGE_TEMPLATE

### Community 145 - "AutomationTriggerType"
Cohesion: 0.36
Nodes (7): EditAutomationPage(), load(), BuilderInitial, fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 146 - "ContactDetailView"
Cohesion: 0.13
Nodes (16): handleBulkTag(), ContactDetailView(), copyPhone(), saveCustomFields(), saveDetails(), toggleTag(), handleSubmit(), CustomValueRow (+8 more)

### Community 147 - "account-access-alert.tsx"
Cohesion: 0.40
Nodes (7): class-variance-authority, AccountAccessAlert(), Alert(), AlertAction(), AlertDescription(), AlertTitle(), alertVariants

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "submit/route.ts"
Cohesion: 0.13
Nodes (16): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+8 more)

### Community 150 - "StepEditor"
Cohesion: 0.33
Nodes (8): AgentSelect(), ConditionEditor(), ContactFieldSelect(), DealPipelineFields(), FieldBlock(), SendTemplateFields(), StepEditor(), useResources()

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
Cohesion: 0.22
Nodes (10): MediaLightboxProps, MessageActionsProps, MessageBubbleProps, UseRealtimeOptions, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem (+2 more)

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "ListEditor"
Cohesion: 0.19
Nodes (7): ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.13
Nodes (10): getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), DemoTransport, RealtimeListener, Transport, DemoFilterOp, DemoOrderOp (+2 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "settings-sections.ts"
Cohesion: 0.31
Nodes (8): DEFAULT_SECTION, isSection(), RAIL_GROUPS, resolveSection(), SECTION_META, SectionMeta, SETTINGS_SECTIONS, SettingsSection

### Community 162 - "translate-request.ts"
Cohesion: 0.09
Nodes (30): GET(), POST(), t, DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody (+22 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.17
Nodes (13): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, UploadAccountMediaResult, kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER (+5 more)

### Community 164 - "locales.ts"
Cohesion: 0.28
Nodes (7): AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, mergeMessages(), Messages

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 166 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 169 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 170 - "send-message.test.ts"
Cohesion: 0.29
Nodes (6): applyPendingMessageStatuses, CapturedWrites, expectSendError(), noDb(), sendTemplateMessage, TEMPLATE_ROW

### Community 171 - "icu-safety.test.ts"
Cohesion: 0.33
Nodes (5): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles()

### Community 177 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 178 - "webhooks/route.ts"
Cohesion: 0.24
Nodes (13): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+5 more)

### Community 203 - "flow-builder.tsx"
Cohesion: 0.10
Nodes (44): FlowEditorPage(), EntryPicker(), FlowBuilder(), NodeCard(), NodeConfigWithAdvanced(), FlowNodeCard(), slotColor(), FlowEditorShell() (+36 more)

### Community 204 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 208 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 209 - "ContactsPage"
Cohesion: 0.08
Nodes (17): ContactsPage(), handleExportCsv(), MessageActions(), handleContextMenu(), QUICK_EMOJIS, Popover(), PopoverContent(), PopoverDescription() (+9 more)

### Community 214 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 217 - "invite/page.tsx"
Cohesion: 0.17
Nodes (7): InvitePage(), referralCode(), sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 218 - "logs/page.tsx"
Cohesion: 0.43
Nodes (6): AutomationLogsPage(), load(), StatusBadge(), StepRow(), formatRelative(), AutomationLog

### Community 219 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

### Community 220 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 221 - "resource-cards.tsx"
Cohesion: 0.50
Nodes (3): CardDef, CARDS, RESOURCE_LINKS

### Community 222 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

### Community 223 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 224 - "document-click.ts"
Cohesion: 0.60
Nodes (3): DocumentClickInput, shouldDownloadDocumentClick(), plainClick

### Community 225 - "reply-target.ts"
Cohesion: 0.50
Nodes (3): parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN

### Community 226 - "resetDemoDb"
Cohesion: 0.67
Nodes (3): DELETE(), POST(), resetDemoDb()

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890`, `RFC-1918` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1648 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `messages.test.ts` to `send-message.ts`, `getT`, `checkRateLimit`, `automations/[id]/route.ts`, `whatsapp/config/route.ts`, `translate.ts`, `builder-tree.test.ts`, `meta-api.ts`, `vision.ts`, `notifications/page.tsx`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `broadcast-core.ts`, `flow-canvas.tsx`, `ssrf.ts`, `whatsapp/route.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `steps-tree.ts`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `useAuth`, `resolve-import-tags.ts`, `knowledge/[id]/route.ts`, `create.ts`, `custom-business.ts`, `ai/types.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `sync/route.ts`, `package.json`, `webhook/route.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `toErrorResponse`, `interactive.ts`, `wa-identity.ts`, `template-webhook.ts`, `time-of-day.ts`, `template-components.ts`, `transcribe.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `tags/route.ts`, `template-header-handle.test.ts`, `usage/route.ts`, `flows/cron/route.ts`, `toApiErrorResponse`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `conversation-list.tsx`, `invitations/route.ts`, `paged-query.ts`, `broadcast-audience.test.ts`, `filename.ts`, `flows/[id]/route.test.ts`, `message-composer.tsx`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `contacts.ts`, `ai/config/route.ts`, `template-validators.ts`, `header-status-pills.tsx`, `business-settings.tsx`, `phone-utils.ts`, `proxy-response-headers.ts`, `flows/meta-send.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `template-message-view.ts`, `ContactDetailView`, `flows/engine.test.ts`, `submit/route.ts`, `gallery.ts`, `error-screen.tsx`, `upload-media.ts`, `ref_node_crypto`, `safety.ts`, `send-message.test.ts`, `icu-safety.test.ts`, `stage-sync.ts`, `webhooks/route.ts`, `flow-builder.tsx`, `scopes.ts`, `ContactsPage`, `contactSearchFilter`, `invite/page.tsx`, `next.config.ts`, `account.test.ts`, `linkify-text.test.ts`, `document-click.ts`, `reply-target.ts`, `contacts/route.test.ts`, `contact-picker.ts`, `assignment.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6052` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.042411614464309716 - nodes in this community are weakly interconnected._
- **Why does `next` connect `toErrorResponse` to `Button`, `header-status-pills.tsx`, `checkRateLimit`, `automations/[id]/route.ts`, `types/index.ts`, `Button`, `whatsapp/config/route.ts`, `template-manager.tsx`, `invoice-dialog.tsx`, `contact/page.tsx`, `AutomationTriggerType`, `@supabase/supabase-js`, `notifications/page.tsx`, `webhook/route.ts`, `submit/route.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `db.ts`, `broadcast-core.ts`, `translate-request.ts`, `whatsapp/route.ts`, `locales.ts`, `api-context.ts`, `dashboard/page.tsx`, `use-theme.tsx`, `browser-notify.ts`, `useAuth`, `dependencies`, `knowledge/[id]/route.ts`, `custom-business.ts`, `sync/route.ts`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `billing/page.tsx`, `flow-builder.tsx`, `tags/route.ts`, `logs/page.tsx`, `usage/route.ts`, `next.config.ts`, `flows/cron/route.ts`, `toApiErrorResponse`, `message-thread.tsx`, `health/route.ts`, `icon.tsx`, `resetDemoDb`, `resource-cards.tsx`, `invitations/route.ts`, `integrations/page.tsx`, `join/layout.tsx`, `broadcasts/new/page.tsx`, `sidebar.tsx`, `mode.ts`, `message-composer.tsx`, `dashboard-shell.tsx`, `contacts.ts`, `ai/config/route.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0960960960960961 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `@supabase/supabase-js` to `Button`, `send-message.ts`, `phone-utils.ts`, `checkRateLimit`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `translate.ts`, `broadcast-delivery-lease.ts`, `webhook/route.ts`, `submit/route.ts`, `broadcasts/[id]/page.tsx`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `send-message.test.ts`, `message-status-sync.ts`, `useAuth`, `dependencies`, `resolve-import-tags.ts`, `knowledge/[id]/route.ts`, `create.ts`, `ai/types.ts`, `package.json`, `toErrorResponse`, `template-webhook.ts`, `flows/cron/route.ts`, `callback.ts`, `invitations/route.ts`, `paged-query.ts`, `broadcast-audience.test.ts`, `broadcast-audience.ts`, `mode.ts`, `contacts.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `getT` be split into smaller, more focused modules?**
  _Cohesion score 0.12624584717607973 - nodes in this community are weakly interconnected._
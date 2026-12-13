# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 798 files · ~619,397 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 5031 nodes · 15484 edges · 232 communities (189 shown, 43 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cab9f1e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- message-bubble.tsx
- sendMessageToConversation
- getT
- checkRateLimit
- use-auth.tsx
- createClient
- createInvoice
- mcp-server/package.json
- whatsapp/config/route.ts
- flow-builder.tsx
- next
- flow_runs
- builder-tree.test.ts
- encoderWorker.min.js
- meta-api.ts
- ssrf.ts
- translate.ts
- auto-reply.ts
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
- deliver.ts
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
- message-thread.tsx
- pdf.ts
- custom-business.ts
- template-send-builder.ts
- template-gallery.tsx
- env
- peek-result.ts
- lead-sources-settings.tsx
- members-tab.tsx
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
- supabaseAdmin
- interactive.ts
- ai/types.ts
- account.ts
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
- template-manager.tsx
- template-header-handle.test.ts
- usage/route.ts
- flows/cron/route.ts
- toApiErrorResponse
- callback.ts
- inbox/page.tsx
- vitest
- inbox/conversations.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- MessageTemplate
- integrations/page.tsx
- paged-query.ts
- Message
- ai_knowledge_chunks
- attributes
- compilerOptions
- knowledge/route.ts
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- isSupabaseConfigured
- sidebar.tsx
- mode.ts
- MessageThread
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
- header-status-pills.tsx
- phone-utils.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- next-intl
- automations/cron/route.ts
- flows/meta-send.ts
- dispatch.test.ts
- conversation-list.tsx
- public.claim_referral
- flow-editor-state.tsx
- contact/page.tsx
- broadcast-core.ts
- use-unread-notifications.ts
- ContactsPage
- cn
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
- DemoTransport
- 065_referrals.sql
- pull_request_template.md
- time-of-day.ts
- translate-request.ts
- upload-media.ts
- icuSignature
- Code of Conduct
- ListEditor
- graphify-session-start.sh
- glama.json
- words.ts
- payment-invoice.ts
- icu-safety.test.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- ai/catalogue.ts
- webhooks/route.ts
- postcss.config.mjs
- vercel.json
- flow-editor-shell.tsx
- isDemoModeServer
- shared.tsx
- @dnd-kit/utilities
- linkifyjs@^4.4.0
- eslint.config.mjs
- message-actions.tsx
- pdf-lib
- business-footer.tsx
- tw-animate-css@^1.4.0
- @xyflow/react
- invite/page.tsx
- tag-events.ts
- AutomationTriggerType
- icon.tsx
- locales.ts
- safety.ts
- blankButtonsPayload
- keys.ts
- SendListForm
- isValidUpiId
- flows/[id]/page.tsx
- templates/[id]/route.test.ts
- custom-value-writes.ts
- template-status.ts
- @dagrejs/dagre

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 193 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 150 edges
6. `next-intl` - 147 edges
7. `next` - 142 edges
8. `lucide-react` - 133 edges
9. `useAuth()` - 112 edges
10. `Input()` - 109 edges

## Surprising Connections (you probably didn't know these)
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `MessageActionsProps` --references--> `Message`  [EXTRACTED]
  src/components/inbox/message-actions.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (232 total, 43 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (115): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER, PAGE_SIZE_OPTIONS (+107 more)

### Community 1 - "message-bubble.tsx"
Cohesion: 0.12
Nodes (29): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+21 more)

### Community 2 - "sendMessageToConversation"
Cohesion: 0.14
Nodes (17): SendMessageParams, sendMessageToConversation(), applyPendingMessageStatuses, CapturedWrites, expectSendError(), noDb(), sendTemplateMessage, TEMPLATE_ROW (+9 more)

### Community 3 - "getT"
Cohesion: 0.12
Nodes (33): aiRequestTimeoutMs(), MAX_OUTPUT_TOKENS, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+25 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.08
Nodes (60): RFC-6585, DELETE(), t, GET(), POST(), t, DELETE(), t (+52 more)

### Community 5 - "use-auth.tsx"
Cohesion: 0.10
Nodes (32): RequireRole(), RequireRoleProps, ApiKey, ApiKeysSettings(), CreateKeyDialog(), fmtDate(), keyStatus(), Member (+24 more)

### Community 6 - "createClient"
Cohesion: 0.07
Nodes (37): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft() (+29 more)

### Community 7 - "createInvoice"
Cohesion: 0.33
Nodes (11): clip(), createInvoice(), formatInvoiceNumber(), formatRupees(), BY_CODE, gstinCheckChar(), gstinStateCode(), GstState (+3 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (41): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+33 more)

### Community 10 - "flow-builder.tsx"
Cohesion: 0.12
Nodes (34): ConditionEditor(), Step3Personalize(), EntryPicker(), FlowBuilder(), KeywordsInput(), NodeCard(), NodeConfigWithAdvanced(), TriggerPanel() (+26 more)

### Community 11 - "next"
Cohesion: 0.07
Nodes (37): nextConfig, SECURITY_HEADERS, withNextIntl, next, GET(), POST(), t, POST() (+29 more)

### Community 12 - "flow_runs"
Cohesion: 0.17
Nodes (17): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+9 more)

### Community 13 - "builder-tree.test.ts"
Cohesion: 0.12
Nodes (20): AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt(), save(), updateStep(), newStepId(), ResourcesProvider() (+12 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (52): attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+44 more)

### Community 16 - "ssrf.ts"
Cohesion: 0.12
Nodes (23): RFC-6052, RFC-6890, ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES (+15 more)

### Community 17 - "translate.ts"
Cohesion: 0.06
Nodes (36): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+28 more)

### Community 18 - "auto-reply.ts"
Cohesion: 0.08
Nodes (40): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+32 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.09
Nodes (42): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+34 more)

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
Cohesion: 0.19
Nodes (16): AccountRow, CreateInvoiceInput, INVOICE_BUCKET, computeInvoice(), INVOICE_KIND_TITLES, InvoiceInputError, InvoiceKind, InvoiceLine (+8 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.13
Nodes (7): migrations, migrationsDir, migrations, migrationsDir, tablesWithoutDomainData, refreshedCookies, ROTATED

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (31): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+23 more)

### Community 27 - "trigger-meta.ts"
Cohesion: 0.12
Nodes (14): InteractiveReplyConfig(), KeywordMatchConfig(), TriggerCard(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, isKnownTrigger(), RelativeTimeKey (+6 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.20
Nodes (21): POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated(), ensureTable(), executeDemoQuery() (+13 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.12
Nodes (17): BroadcastPlan, CreatedBroadcastPlan, contactPhone(), planBroadcastResume(), RecipientRow, releaseBroadcastDelivery(), RESUME_MAX_PER_REQUEST, RESUME_MAX_SCAN_PAGES (+9 more)

### Community 31 - "flow-canvas.tsx"
Cohesion: 0.13
Nodes (24): ADD_NODE_TYPES, CanvasAddNodeButton(), FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeEditSheet(), slotColor(), nodeColors() (+16 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+22 more)

### Community 33 - "deliver.ts"
Cohesion: 0.15
Nodes (11): deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls, makeDb(), Row (+3 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.10
Nodes (25): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), maxDuration, h, stopBody, POST(), POST() (+17 more)

### Community 35 - "tag-events.ts"
Cohesion: 0.16
Nodes (17): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+9 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (25): GET(), API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS, ApiKeyRow (+17 more)

### Community 37 - "contacts"
Cohesion: 0.10
Nodes (39): contact_custom_values, contact_notes, contact_tags, contacts, custom_fields, deals, idx_contact_tags_contact, idx_contact_tags_tag (+31 more)

### Community 38 - "dashboard/page.tsx"
Cohesion: 0.05
Nodes (88): next-intl, DashboardPage(), DashboardPageInner(), FreePlanBanner(), ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES (+80 more)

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
Cohesion: 0.08
Nodes (30): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+22 more)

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
Cohesion: 0.18
Nodes (17): GET(), GET(), fakeSupabase(), mocks, serializeConversation(), buildPage(), Cursor, decodeCursor() (+9 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "contact-detail-view.tsx"
Cohesion: 0.06
Nodes (47): ContactWithTags, AutomationResources, ContactDetailView(), ContactDetailViewProps, TemplateSendValues, DealCard(), DealCardProps, formatDate() (+39 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 52 - "message-thread.tsx"
Cohesion: 0.07
Nodes (29): AiLastOutcome(), CHAT_MEDIA_BUCKET, ComposerMediaKind, formatDuration(), MEDIA_CAPTION_MAX, MediaDraft, MessageComposerProps, PICKER_ACCEPT (+21 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (15): A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty(), HEAD_FILL (+7 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "template-send-builder.ts"
Cohesion: 0.24
Nodes (12): collectVariableSlots(), buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter (+4 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.12
Nodes (27): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateGallery(), TemplatePhone(), TemplateFormData (+19 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.23
Nodes (11): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+3 more)

### Community 60 - "members-tab.tsx"
Cohesion: 0.11
Nodes (23): InviteRole, RolePage(), ROLES, STEPS, DeltaBadge(), KpiTile(), TONE_CLASS, computeStageProbability() (+15 more)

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
Cohesion: 0.06
Nodes (27): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+19 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.13
Nodes (26): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), BranchColumn(), ConditionBranches(), ContactFieldSelect(), DealPipelineFields() (+18 more)

### Community 66 - "billing/page.tsx"
Cohesion: 0.07
Nodes (41): BillingSummary, EMPTY, GET(), PaymentRow, BroadcastResult, POST(), t, BillingPage() (+33 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.08
Nodes (33): Step2Props, Step4Props, BroadcastApiResult, BroadcastPayload, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted (+25 more)

### Community 68 - "download.ts"
Cohesion: 0.13
Nodes (21): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.13
Nodes (12): STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), resolve(), step() (+4 more)

### Community 70 - "types/index.ts"
Cohesion: 0.07
Nodes (44): appendResults(), AwaitingReplyInput, evaluateCondition(), ExecuteArgs, executeStepsFrom(), finalizeLog(), matchesWholeWord(), PendingRow (+36 more)

### Community 71 - "DemoQueryBuilder"
Cohesion: 0.06
Nodes (10): getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), DemoQueryBuilder, RealtimeListener, Transport, DemoFilterOp, DemoOrderOp (+2 more)

### Community 72 - "supabaseAdmin"
Cohesion: 0.08
Nodes (40): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+32 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 74 - "ai/types.ts"
Cohesion: 0.10
Nodes (22): ARGS, h, Catalogue, resolveCatalogueRef(), PROFORMA_SENTINEL, GenerateArgs, parseGeneration(), parseProformaRequest() (+14 more)

### Community 75 - "account.ts"
Cohesion: 0.11
Nodes (22): GET(), ProfileRow, t, GET(), POST(), t, POST(), CreditTransactionRow (+14 more)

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
Cohesion: 0.08
Nodes (68): lucide-react, react, sonner, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage() (+60 more)

### Community 81 - "broadcast-recipient-webhook.ts"
Cohesion: 0.12
Nodes (22): allowedPredecessors(), broadcastStatusConfig, getRecipientStatus(), isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+14 more)

### Community 82 - "template-components.ts"
Cohesion: 0.22
Nodes (12): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+4 more)

### Community 83 - "transcribe.ts"
Cohesion: 0.44
Nodes (7): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs()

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

### Community 89 - "template-manager.tsx"
Cohesion: 0.10
Nodes (18): TemplatesPage(), CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyButton(), emptyForm, HEADER_FORMATS, HeaderFormat (+10 more)

### Community 90 - "template-header-handle.test.ts"
Cohesion: 0.18
Nodes (11): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), ensureMediaHeaderHandle(), t (+3 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.12
Nodes (18): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), decideFallback() (+10 more)

### Community 93 - "toApiErrorResponse"
Cohesion: 0.23
Nodes (20): GET(), POST(), GET(), PATCH(), POST(), GET(), params, POST() (+12 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "inbox/page.tsx"
Cohesion: 0.20
Nodes (17): InboxPage(), InboxPageInner(), useRealtime(), parseInboxFilter(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs() (+9 more)

### Community 96 - "vitest"
Cohesion: 0.08
Nodes (13): vitest, FakeState, h, AUTO_PROFORMA_NOTE, createInvoice, ITEMS, BuilderCall, createClient (+5 more)

### Community 97 - "inbox/conversations.ts"
Cohesion: 0.24
Nodes (7): ContactFilters, CONVERSATION_SELECT, matchesContactFilters(), normalizeConversation(), normalizeConversations(), RawContact, RawConversation

### Community 98 - "public.dashboard_overview"
Cohesion: 0.13
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.19
Nodes (19): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), POST() (+11 more)

### Community 101 - "MessageTemplate"
Cohesion: 0.12
Nodes (16): NewRecipient, Step1Props, contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT (+8 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.33
Nodes (4): Icon, IntegrationsPage(), LIVE, SOON

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "Message"
Cohesion: 0.15
Nodes (15): ConversationItemProps, MediaLightboxProps, MessageThreadProps, RealtimeEvent, UseRealtimeOptions, ApiConversation, ApiMessage, serializeMessage() (+7 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (14): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at (+6 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "knowledge/route.ts"
Cohesion: 0.19
Nodes (13): describeError(), POST(), t, h, reindex(), GET(), POST(), t (+5 more)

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
Cohesion: 0.14
Nodes (21): AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds() (+13 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "isSupabaseConfigured"
Cohesion: 0.18
Nodes (12): FEATURES, HomePage(), metadata, handleClearDemoAndConnect(), disableDemoModeBrowser(), isDemoEnvForced(), isPlaceholder(), isSupabaseConfigured() (+4 more)

### Community 116 - "sidebar.tsx"
Cohesion: 0.20
Nodes (12): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+4 more)

### Community 117 - "mode.ts"
Cohesion: 0.28
Nodes (11): POST(), seedCustomDemoDb(), CustomDemoBusinessConfig, decodeCustomDemoConfig(), DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME, DEMO_OWNER_ID (+3 more)

### Community 118 - "MessageThread"
Cohesion: 0.11
Nodes (39): AutomationCard(), handleBulkTag(), AddButton(), copyPhone(), toggleTag(), AddNodeButton(), ContactSidebar(), toggleBlock() (+31 more)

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
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (16): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+8 more)

### Community 124 - "contacts.ts"
Cohesion: 0.12
Nodes (22): GET(), mocks, fakeSupabase(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+14 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "ai/config/route.ts"
Cohesion: 0.13
Nodes (21): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+13 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.37
Nodes (14): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, baseValid, validateBody() (+6 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "inbox-filters.ts"
Cohesion: 0.29
Nodes (11): applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead(), isWindowClosing(), ago() (+3 more)

### Community 130 - "header-status-pills.tsx"
Cohesion: 0.18
Nodes (13): ConnectWhatsAppCard(), BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useWhatsAppHealth() (+5 more)

### Community 131 - "phone-utils.ts"
Cohesion: 0.13
Nodes (20): @supabase/supabase-js, checkDuplicate(), handleImport(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), isUniqueViolation() (+12 more)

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
Nodes (53): ProjectsPage(), SettingsPage(), SettingsPageInner(), LockedFeatureCard(), buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), MorningCockpitProps (+45 more)

### Community 137 - "automations/cron/route.ts"
Cohesion: 0.19
Nodes (16): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), parkForReply(), requeueStalledExecutions(), resolveConversationId(), resolveResumePoint() (+8 more)

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.13
Nodes (33): interpolate(), runStep(), engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput, SendTemplateArgs, SendTextArgs (+25 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "conversation-list.tsx"
Cohesion: 0.18
Nodes (13): ConversationItem(), handleSendSorryOffer(), ConversationListProps, STATUS_COLORS, InboxFilter, getServiceWindow(), requiresOpenWindow(), SERVICE_WINDOW_MS (+5 more)

### Community 141 - "public.claim_referral"
Cohesion: 0.10
Nodes (21): credit_transactions, idx_credit_transactions_account_created, idx_credit_transactions_one_reward, public.account_credit_balance(), public.claim_referral(), public.claim_referral(), public.credit_referral_on_whatsapp_connect(), public.grant_referral_reward() (+13 more)

### Community 142 - "flow-editor-state.tsx"
Cohesion: 0.26
Nodes (14): NodeData, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx (+6 more)

### Community 143 - "contact/page.tsx"
Cohesion: 0.33
Nodes (12): ContactPage(), metadata, metadata, PrivacyPage(), metadata, RefundPolicyPage(), metadata, TermsPage() (+4 more)

### Community 144 - "broadcast-core.ts"
Cohesion: 0.22
Nodes (7): maxDuration, BroadcastError, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams, PlannedRecipient, db

### Community 145 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 146 - "ContactsPage"
Cohesion: 0.13
Nodes (6): ContactsPage(), handleExportCsv(), lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 147 - "cn"
Cohesion: 0.08
Nodes (32): @base-ui/react, class-variance-authority, AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), Turn (+24 more)

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "submit/route.ts"
Cohesion: 0.06
Nodes (37): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+29 more)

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

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "time-of-day.ts"
Cohesion: 0.32
Nodes (10): set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE, listTimeZones(), minutesInTimeZone() (+2 more)

### Community 162 - "translate-request.ts"
Cohesion: 0.10
Nodes (28): POST(), POST(), POST(), maxDuration, POST(), t, isAppLocale(), parseItem() (+20 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.08
Nodes (36): handleLogoUpload(), handleHeaderMediaFile(), basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename() (+28 more)

### Community 164 - "icuSignature"
Cohesion: 0.61
Nodes (8): icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek(), readIdent(), skipWs()

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 166 - "ListEditor"
Cohesion: 0.19
Nodes (7): ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 169 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 170 - "payment-invoice.ts"
Cohesion: 0.30
Nodes (9): GET(), buildPaymentInvoice(), PaidPayment, PaymentBuyer, paymentInvoiceNumber(), PLAN_NAMES, payment, financialYear() (+1 more)

### Community 171 - "icu-safety.test.ts"
Cohesion: 0.33
Nodes (5): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles()

### Community 177 - "ai/catalogue.ts"
Cohesion: 0.29
Nodes (9): CatalogueProduct, catalogueRef(), formatCatalogue(), loadBusinessGrounding(), loadBusinessName(), loadCatalogue(), MAX_CATALOGUE_PRODUCTS, rupees() (+1 more)

### Community 178 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (14): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+6 more)

### Community 203 - "flow-editor-shell.tsx"
Cohesion: 0.24
Nodes (11): FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, SegButton(), useMatchMedia(), View, useFlowEditor(), EditorHeader() (+3 more)

### Community 204 - "isDemoModeServer"
Cohesion: 0.25
Nodes (9): DELETE(), dynamic, GET(), POST(), GET(), getDemoEvents(), resetDemoDb(), isDemoModeServer() (+1 more)

### Community 205 - "shared.tsx"
Cohesion: 0.27
Nodes (9): groupNodeTypesByCategory(), NODE_CATEGORIES, NODE_HUE, NODE_META, NodeCategory, NodeType, summarizeNode(), ALL_TYPES (+1 more)

### Community 208 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 209 - "message-actions.tsx"
Cohesion: 0.16
Nodes (12): MessageActions(), handleContextMenu(), MessageActionsProps, QUICK_EMOJIS, Popover(), PopoverContent(), PopoverDescription(), PopoverHeader() (+4 more)

### Community 214 - "business-footer.tsx"
Cohesion: 0.33
Nodes (6): AuthLayout(), metadata, LegalLayout(), BusinessFooter(), LEGAL_PAGES, LegalLinks()

### Community 217 - "invite/page.tsx"
Cohesion: 0.30
Nodes (7): ReferralSummary, sql, sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 218 - "tag-events.ts"
Cohesion: 0.31
Nodes (7): AutomationContext, getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, AddContactTagAndDispatchInput, AddContactTagResult, base, mocks

### Community 219 - "AutomationTriggerType"
Cohesion: 0.31
Nodes (8): EditAutomationPage(), load(), BuilderInitial, cid(), fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 220 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 221 - "locales.ts"
Cohesion: 0.28
Nodes (7): AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, mergeMessages(), Messages

### Community 222 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 223 - "blankButtonsPayload"
Cohesion: 0.29
Nodes (8): blankConfig(), toStepConfig(), blankButtonsPayload(), blankListPayload(), switchKind(), emptyDraft(), openCreate(), openEdit()

### Community 224 - "keys.ts"
Cohesion: 0.46
Nodes (6): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual()

### Community 226 - "isValidUpiId"
Cohesion: 0.62
Nodes (5): handleSave(), buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 227 - "flows/[id]/page.tsx"
Cohesion: 0.47
Nodes (5): FlowEditorPage(), Props, ProviderProps, FlowNodeRow, FlowRow

### Community 228 - "templates/[id]/route.test.ts"
Cohesion: 0.18
Nodes (8): makeSupabaseMock(), builder(), meta, params, patchTemplate(), supabaseMock, TEMPLATE, templateUpdates

### Community 229 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 230 - "template-status.ts"
Cohesion: 0.40
Nodes (4): t, templateStatusConfig, TemplateStatusDisplay, MessageTemplateStatus

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890`, `RFC-1918` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1653 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `Button`, `message-bubble.tsx`, `sendMessageToConversation`, `getT`, `checkRateLimit`, `use-auth.tsx`, `createInvoice`, `whatsapp/config/route.ts`, `next`, `builder-tree.test.ts`, `meta-api.ts`, `ssrf.ts`, `translate.ts`, `auto-reply.ts`, `webhook/route.ts`, `messages.test.ts`, `create.ts`, `messages.test.ts`, `broadcast-core.ts`, `flow-canvas.tsx`, `deliver.ts`, `whatsapp/route.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `contact-detail-view.tsx`, `resolve-import-tags.ts`, `message-thread.tsx`, `custom-business.ts`, `template-send-builder.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `package.json`, `webhook/route.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `supabaseAdmin`, `interactive.ts`, `ai/types.ts`, `account.ts`, `broadcast-recipient-webhook.ts`, `template-components.ts`, `transcribe.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `template-header-handle.test.ts`, `usage/route.ts`, `flows/cron/route.ts`, `toApiErrorResponse`, `callback.ts`, `inbox/page.tsx`, `inbox/conversations.ts`, `invitations/route.ts`, `paged-query.ts`, `Message`, `knowledge/route.ts`, `broadcast-audience.ts`, `flows/[id]/route.test.ts`, `sidebar.tsx`, `MessageThread`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `contacts.ts`, `ai/config/route.ts`, `template-validators.ts`, `inbox-filters.ts`, `header-status-pills.tsx`, `phone-utils.ts`, `flows/meta-send.ts`, `dispatch.test.ts`, `conversation-list.tsx`, `flow-editor-state.tsx`, `broadcast-core.ts`, `use-unread-notifications.ts`, `ContactsPage`, `flows/engine.test.ts`, `submit/route.ts`, `meta-send.test.ts`, `create.test.ts`, `error-screen.tsx`, `time-of-day.ts`, `translate-request.ts`, `upload-media.ts`, `payment-invoice.ts`, `icu-safety.test.ts`, `ai/catalogue.ts`, `webhooks/route.ts`, `shared.tsx`, `message-actions.tsx`, `invite/page.tsx`, `tag-events.ts`, `safety.ts`, `keys.ts`, `isValidUpiId`, `templates/[id]/route.test.ts`, `custom-value-writes.ts`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6052` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.03961566888396157 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `header-status-pills.tsx`, `checkRateLimit`, `createClient`, `next-intl`, `automations/cron/route.ts`, `whatsapp/config/route.ts`, `flow-editor-state.tsx`, `contact/page.tsx`, `broadcast-core.ts`, `translate.ts`, `auto-reply.ts`, `webhook/route.ts`, `submit/route.ts`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `db.ts`, `translate-request.ts`, `tag-events.ts`, `whatsapp/route.ts`, `api-context.ts`, `dashboard/page.tsx`, `use-theme.tsx`, `payment-invoice.ts`, `invoice-settings.tsx`, `browser-notify.ts`, `contact-detail-view.tsx`, `dependencies`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `billing/page.tsx`, `supabaseAdmin`, `account.ts`, `isDemoModeServer`, `flow-editor-shell.tsx`, `react`, `business-footer.tsx`, `usage/route.ts`, `flows/cron/route.ts`, `toApiErrorResponse`, `AutomationTriggerType`, `inbox/page.tsx`, `icon.tsx`, `locales.ts`, `flows/[id]/page.tsx`, `invitations/route.ts`, `integrations/page.tsx`, `knowledge/route.ts`, `isSupabaseConfigured`, `sidebar.tsx`, `mode.ts`, `MessageThread`, `dashboard-shell.tsx`, `ai/config/route.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `message-bubble.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12012012012012012 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `phone-utils.ts` to `sendMessageToConversation`, `checkRateLimit`, `use-auth.tsx`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `meta-api.ts`, `broadcast-core.ts`, `translate.ts`, `auto-reply.ts`, `webhook/route.ts`, `submit/route.ts`, `create.ts`, `create.test.ts`, `broadcast-core.ts`, `deliver.ts`, `tag-events.ts`, `api-context.ts`, `dashboard/page.tsx`, `business-reaction.ts`, `message-status-sync.ts`, `ai/catalogue.ts`, `dependencies`, `resolve-import-tags.ts`, `members-tab.tsx`, `package.json`, `webhook/route.test.ts`, `billing/page.tsx`, `use-broadcast-sending.ts`, `DemoQueryBuilder`, `supabaseAdmin`, `ai/types.ts`, `account.ts`, `react`, `broadcast-recipient-webhook.ts`, `tag-events.ts`, `flows/cron/route.ts`, `callback.ts`, `vitest`, `invitations/route.ts`, `paged-query.ts`, `Message`, `knowledge/route.ts`, `broadcast-audience.ts`, `isSupabaseConfigured`, `contacts.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `sendMessageToConversation` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
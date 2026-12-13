# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 773 files · ~605,377 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4913 nodes · 15028 edges · 239 communities (191 shown, 48 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8fe1a22e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- fetchTemplates
- send-message.ts
- getT
- next
- @supabase/supabase-js
- createClient
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- useAuth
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
- contacts/page.tsx
- use-auth.tsx
- Endpoints
- db.ts
- broadcast-core.ts
- contact-detail-view.tsx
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
- broadcast-status.ts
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
- builder-tree.test.ts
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
- account.ts
- Conversation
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
- invoice-settings.tsx
- message-thread.tsx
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
- proxy-response-headers.ts
- phone-utils.ts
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
- invoice-dialog.tsx
- next
- business-reaction.ts
- linkify-text.test.ts
- vitest
- inbox-filters.ts
- flows/engine.test.ts
- submit/route.ts
- meta-send.test.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- gallery.ts
- contact_links
- ListEditor
- error-screen.tsx
- mode.ts
- 065_referrals.sql
- pull_request_template.md
- DealForm
- translate-request.ts
- upload-media.ts
- handoff-reply.ts
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- safety.ts
- isUniqueViolation
- time-of-day.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- invoices
- filename.ts
- postcss.config.mjs
- vercel.json
- flow-editor-state.tsx
- create.test.ts
- BuilderNode
- contactSearchFilter
- scopes.ts
- eslint.config.mjs
- page-bounds.ts
- template-message-view.ts
- catalogue.ts
- kpi-row.tsx
- send-message.test.ts
- invite/page.tsx
- words.ts
- stage-sync.ts
- Step2SelectAudience
- linkify-react
- repository
- next.config.ts
- custom-value-writes.ts
- message_templates_account_name_language_key
- account.test.ts
- builder
- document-click.ts
- flows/cron/route.ts
- clsx
- 014_message_templates_meta_integration.sql
- 028_webhook_endpoints.sql
- opus-recorder
- react-dom
- @supabase/ssr
- idx_whatsapp_config_registered_at
- idx_automation_pending_awaiting_reply
- idx_automation_pending_stalled

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 191 edges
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
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `NodeConfigFormProps` --references--> `BuilderNode`  [EXTRACTED]
  src/components/flows/forms/node-config-form.tsx → src/components/flows/shared.tsx

## Import Cycles
- None detected.

## Communities (239 total, 48 thin omitted)

### Community 0 - "Button"
Cohesion: 0.05
Nodes (84): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), describeTrigger(), EmptyState(), FlowCard() (+76 more)

### Community 1 - "fetchTemplates"
Cohesion: 0.40
Nodes (5): buildSubmitPayload(), fetchTemplates(), handleDemoStatusChange(), handleSubmit(), handleSyncFromMeta()

### Community 2 - "send-message.ts"
Cohesion: 0.10
Nodes (31): Step1Props, TemplatePickerProps, engineSendTemplate(), engineSendText(), SendInput, SendInteractiveArgs, SendTemplateArgs, SendTextArgs (+23 more)

### Community 3 - "getT"
Cohesion: 0.17
Nodes (24): AnthropicResponse, generateAnthropic(), normalizeForAnthropic(), t, allowedPrivateHosts(), generateOpenAiCompatible(), request(), isReasoningModel() (+16 more)

### Community 4 - "next"
Cohesion: 0.07
Nodes (50): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+42 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.09
Nodes (31): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+23 more)

### Community 6 - "createClient"
Cohesion: 0.06
Nodes (56): BillingPage(), handleDelete(), NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), NotificationsPage(), Step1ChooseTemplate(), fetchTemplates() (+48 more)

### Community 7 - "types/index.ts"
Cohesion: 0.16
Nodes (34): GET(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), executeAutomation(), executeStepsFrom() (+26 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.06
Nodes (52): BroadcastResult, POST(), t, DELETE(), GET(), metaFailure(), POST(), resolveAccountId() (+44 more)

### Community 10 - "useAuth"
Cohesion: 0.03
Nodes (95): AgentsPage(), Tab, SettingsPage(), SettingsPageInner(), TemplatesPage(), AiPlayground(), handleKeyDown(), send() (+87 more)

### Community 11 - "dashboard/page.tsx"
Cohesion: 0.15
Nodes (13): ActivityFeed(), ActivityFeedProps, KIND_ICON, PAGE_SIZES, PageSize, relativeTime(), groupInboundMessages(), InboundMessageGroup (+5 more)

### Community 12 - "kpi-tile.tsx"
Cohesion: 0.33
Nodes (11): DeltaBadge(), KpiTile(), TONE_CLASS, computeStageProbability(), Metric(), PipelineAnalytics(), Tooltip(), TooltipContent() (+3 more)

### Community 13 - "create.ts"
Cohesion: 0.20
Nodes (15): AccountRow, CreateInvoiceInput, INVOICE_BUCKET, computeInvoice(), InvoiceInputError, InvoiceKind, InvoiceLine, InvoiceLineInput (+7 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.06
Nodes (50): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+42 more)

### Community 16 - "vision.ts"
Cohesion: 0.16
Nodes (22): describeInboundImage(), audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs() (+14 more)

### Community 18 - "@supabase/supabase-js"
Cohesion: 0.17
Nodes (25): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+17 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.09
Nodes (38): @supabase/supabase-js, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+30 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.18
Nodes (35): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, automation_logs, automation_pending_executions (+27 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "cn"
Cohesion: 0.04
Nodes (72): @base-ui/react, AutomationLogsPage(), load(), StatusBadge(), StepRow(), EVENT_COLOR, EventLine(), EventRow (+64 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.09
Nodes (13): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+5 more)

### Community 26 - "contacts/page.tsx"
Cohesion: 0.06
Nodes (46): RFC-4180, BroadcastDetailPage(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES, StatCard() (+38 more)

### Community 27 - "use-auth.tsx"
Cohesion: 0.14
Nodes (27): ProjectsPage(), RequireRoleProps, LockedFeatureCard(), Member, AccountStatus, AccountSummary, AuthContext, AuthContextValue (+19 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.10
Nodes (37): DELETE(), dynamic, GET(), POST(), POST(), DEMO_AI_COOKIE, hydrateDemoAiConfig(), Row (+29 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.08
Nodes (29): POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams, CreatedBroadcastPlan (+21 more)

### Community 31 - "contact-detail-view.tsx"
Cohesion: 0.10
Nodes (27): ContactWithTags, AutomationResources, ContactDetailView(), copyPhone(), saveDetails(), toggleTag(), ContactDetailViewProps, ContactForm() (+19 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (31): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), closureForActiveRun() (+23 more)

### Community 33 - "deliver.ts"
Cohesion: 0.15
Nodes (11): deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls, makeDb(), Row (+3 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.10
Nodes (24): applyDemoStatusUpdates(), ExtractedInbound, extractInboundMessages(), GET(), maxDuration, h, stopBody, POST() (+16 more)

### Community 35 - "tag-write.ts"
Cohesion: 0.11
Nodes (24): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+16 more)

### Community 36 - "api-context.ts"
Cohesion: 0.12
Nodes (26): GET(), API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow (+18 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.08
Nodes (33): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+25 more)

### Community 38 - "Button"
Cohesion: 0.06
Nodes (96): lucide-react, next-intl, react, sonner, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch() (+88 more)

### Community 39 - "conversations"
Cohesion: 0.11
Nodes (24): conversations, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message, idx_messages_reply_to, message_reactions (+16 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (29): devanagari, inter, metadata, RootLayout(), viewport, AppearancePanel(), ModeCard(), noopSubscribe() (+21 more)

### Community 42 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (22): allowedPredecessors(), broadcastStatusConfig, isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER, recipientStatusConfig (+14 more)

### Community 43 - "flow-canvas.tsx"
Cohesion: 0.14
Nodes (24): ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeEditSheet(), slotColor(), nodeColors(), NodeIconChip() (+16 more)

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
Cohesion: 0.13
Nodes (27): GET(), GET(), fakeSupabase(), mocks, GET(), GET(), fakeSupabase(), mocks (+19 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "deal-form.tsx"
Cohesion: 0.22
Nodes (14): DealCard(), DealCardProps, formatDate(), initials(), useNow(), DealFormProps, PipelineAnalyticsProps, DraggableDealCard() (+6 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2, linkifyjs@^4.4.0 (+21 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.11
Nodes (16): handleImport(), assignImportedContactTags(), ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult (+8 more)

### Community 52 - "knowledge.ts"
Cohesion: 0.14
Nodes (11): chunkText(), aiRequestTimeoutMs(), EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+3 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (16): INVOICE_KIND_TITLES, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty() (+8 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (24): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+16 more)

### Community 55 - "ai/types.ts"
Cohesion: 0.08
Nodes (25): ARGS, h, resolveCatalogueRef(), CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker() (+17 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.11
Nodes (31): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateCover(), TemplateGallery(), useLibraryTemplate() (+23 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.23
Nodes (10): applyLeadSource(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE, META_POST_CODE, referralToSource() (+2 more)

### Community 60 - "ssrf.ts"
Cohesion: 0.19
Nodes (12): RFC-6052, RFC-6890, DeliverableUrlOptions, isDeliverableUrl(), isPrivateOrReservedIp(), isReservedIPv4(), isReservedIPv6(), normalizedHostSet() (+4 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.13
Nodes (23): EditAutomationPage(), load(), expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderInitial (+15 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (21): author, bugs, url, @dagrejs/dagre@^3.1.3, qrcode@^1.5.4, recharts@^3.10.1, tailwind-merge@^3.7.0, description (+13 more)

### Community 63 - "profiles"
Cohesion: 0.11
Nodes (20): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notify_conversation_assigned(), on_conversation_assigned (+12 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (17): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+9 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.05
Nodes (70): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), AutomationBuilder(), save(), blankConfig(), BranchColumn() (+62 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.26
Nodes (18): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+10 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.13
Nodes (20): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+12 more)

### Community 68 - "download.ts"
Cohesion: 0.16
Nodes (18): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+10 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.10
Nodes (16): ExecuteArgs, STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), reply() (+8 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (33): t, templateStatusConfig, TemplateStatusDisplay, Account, ActivityLog, AssignConversationStepConfig, AutomationLog, AutomationLogStatus (+25 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.10
Nodes (37): GET(), POST(), t, DELETE(), GET(), Params, PATCH(), t (+29 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.19
Nodes (16): FlowEditorPage(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia(), View (+8 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.15
Nodes (14): clearsRejectionReason(), templateStatusFromWebhookEvent(), createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate(), handleTemplateWebhookChange(), StubParams (+6 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.09
Nodes (21): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_conversations_account (+13 more)

### Community 77 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 78 - "app"
Cohesion: 0.09
Nodes (21): build, env_file, environment, healthcheck, ports, restart, NEXT_PUBLIC_APP_LOCALE, NEXT_PUBLIC_SITE_URL (+13 more)

### Community 79 - "updates"
Cohesion: 0.09
Nodes (21): dependency-type, update-types, dev-dependencies, supabase, types, dependency-name, day, interval (+13 more)

### Community 80 - "builder-tree.test.ts"
Cohesion: 0.13
Nodes (19): addStepAt(), deleteStepAt(), moveStepAt(), updateStep(), newStepId(), StepListProps, atPath(), childPath() (+11 more)

### Community 81 - "createInvoice"
Cohesion: 0.19
Nodes (16): AUTO_PROFORMA_NOTE, createInvoice, ITEMS, sendAutoProforma(), clip(), createInvoice(), CreateInvoiceResult, financialYear() (+8 more)

### Community 82 - "template-components.ts"
Cohesion: 0.18
Nodes (15): TemplateFormData, LibraryContent, buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload() (+7 more)

### Community 83 - "flow-builder.tsx"
Cohesion: 0.18
Nodes (16): EntryPicker(), FlowBuilder(), KeywordsInput(), NodeCard(), NodeConfigWithAdvanced(), groupNodeTypesByCategory(), NODE_CATEGORIES, NODE_HUE (+8 more)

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

### Community 89 - "overview.ts"
Cohesion: 0.09
Nodes (24): DashboardSummaryStats, DEFAULT_OVERVIEW_RANGE, DurationParts, FailedMessage, isOverviewRange(), LatestBroadcast, OVERVIEW_RANGES, OverviewAttention (+16 more)

### Community 90 - "template-header-handle.ts"
Cohesion: 0.18
Nodes (11): isMediaHeaderKind(), MEDIA_HEADER_SPECS, MediaHeaderKind, MediaHeaderSpec, calls, uploadResumableMedia(), ensureMediaHeaderHandle(), t (+3 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.23
Nodes (10): decideFallback(), FallbackAction, resolveFallbackPolicy(), POLICY_REPROMPT_2_HANDOFF, checkRunTimeout(), RunTimeoutCheck, NOW, DEFAULT_FALLBACK_POLICY (+2 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.22
Nodes (15): PATCH(), GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS (+7 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.15
Nodes (23): InboxPage(), InboxPageInner(), MessageActionsProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions, parseInboxFilter() (+15 more)

### Community 96 - "account.ts"
Cohesion: 0.10
Nodes (25): GET(), ProfileRow, t, GET(), POST(), t, CreditTransactionRow, EMPTY (+17 more)

### Community 97 - "Conversation"
Cohesion: 0.16
Nodes (14): GET(), ConversationItemProps, ApiConversation, ApiMessage, serializeConversation(), serializeMessage(), ContactFilters, CONVERSATION_SELECT (+6 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.19
Nodes (19): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), POST() (+11 more)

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
Cohesion: 0.24
Nodes (9): automation_steps, idx_automation_logs_automation, idx_automation_logs_user, idx_automation_pending_due, idx_automation_steps_automation_id, idx_automation_steps_parent, idx_automations_active_trigger, idx_automations_user_id (+1 more)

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

### Community 116 - "translate.ts"
Cohesion: 0.11
Nodes (22): PresenceMap, UsePresenceResult, themeState, buildHandoffSummary(), truncate(), Catalogue, getT(), loadCatalogue() (+14 more)

### Community 117 - "invoice-settings.tsx"
Cohesion: 0.12
Nodes (17): BLANK_FORM, Details, EMPTY_DETAILS, fetchProducts(), Field(), formatPrice(), formFromProduct(), InvoiceSettings() (+9 more)

### Community 118 - "message-thread.tsx"
Cohesion: 0.07
Nodes (57): date-fns, AutomationCard(), TEMPLATE_ICON, TEMPLATE_ORDER, INDIAN_DEFAULT_STAGES, PipelinesPage(), AddButton(), AddNodeButton() (+49 more)

### Community 119 - "dashboard-shell.tsx"
Cohesion: 0.23
Nodes (10): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+2 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "translate-request.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.20
Nodes (8): activeRun(), dispatch(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (11): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, parseContactCsv(), ParseContactCsvResult (+3 more)

### Community 124 - "contacts.ts"
Cohesion: 0.14
Nodes (20): maxDuration, POST(), GET(), PATCH(), POST(), mocks, addContactTags(), ApiContact (+12 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "ai/config/route.ts"
Cohesion: 0.13
Nodes (20): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+12 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.17
Nodes (25): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+17 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 130 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 131 - "phone-utils.ts"
Cohesion: 0.27
Nodes (13): checkDuplicate(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+5 more)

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
Cohesion: 0.39
Nodes (6): CURRENCIES, CurrencyOption, DEFAULT_CURRENCY, formatCompactNumber(), formatCurrencyShort(), t

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.18
Nodes (21): engineSendInteractive(), engineSendInteractiveButtons(), engineSendInteractiveList(), engineSendMedia(), engineSendText(), loadAccountMetaCredentials(), SendInput, SendInteractiveButtonsEngineArgs (+13 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 141 - "public.claim_referral"
Cohesion: 0.22
Nodes (9): credit_transactions, idx_credit_transactions_account_created, idx_credit_transactions_one_reward, public.account_credit_balance(), public.claim_referral(), public.claim_referral(), public.credit_referral_on_whatsapp_connect(), public.grant_referral_reward() (+1 more)

### Community 142 - "invoice-dialog.tsx"
Cohesion: 0.18
Nodes (10): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+2 more)

### Community 143 - "next"
Cohesion: 0.14
Nodes (6): next, metadata, contentType, runtime, size, metadata

### Community 144 - "business-reaction.ts"
Cohesion: 0.21
Nodes (11): MessageBubbleProps, MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW (+3 more)

### Community 145 - "linkify-text.test.ts"
Cohesion: 0.60
Nodes (3): LinkifyText(), LinkifyTextProps, render()

### Community 146 - "vitest"
Cohesion: 0.09
Nodes (14): vitest, handleContextMenu(), catalogueCardText(), handlePick(), CONTACT_PICKER_LIMIT, withSelectedContact(), AssignmentResult, resolveAssignmentResult() (+6 more)

### Community 147 - "inbox-filters.ts"
Cohesion: 0.26
Nodes (12): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+4 more)

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "submit/route.ts"
Cohesion: 0.06
Nodes (34): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+26 more)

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

### Community 154 - "gallery.ts"
Cohesion: 0.31
Nodes (6): MediaLightboxProps, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem, MediaGalleryKind

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "ListEditor"
Cohesion: 0.19
Nodes (7): ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "mode.ts"
Cohesion: 0.09
Nodes (26): POST(), POST(), handleClearDemoAndConnect(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME, DEMO_OWNER_ID (+18 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "DealForm"
Cohesion: 0.24
Nodes (5): DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue()

### Community 162 - "translate-request.ts"
Cohesion: 0.07
Nodes (40): GET(), POST(), t, POST(), t, h, setStatus(), GET() (+32 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.17
Nodes (13): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, UploadAccountMediaResult, kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER, mirrorFileName() (+5 more)

### Community 164 - "handoff-reply.ts"
Cohesion: 0.42
Nodes (7): DEFAULT_HOLDING_REPLIES, HOLDING_REPLY_MAX, HOLDING_REPLY_WINDOW_MS, HoldingLanguage, holdingLanguage(), holdingReplyThrottled(), pickHoldingReply()

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 170 - "isUniqueViolation"
Cohesion: 0.20
Nodes (10): POST(), mocks, isUniqueViolation(), findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script (+2 more)

### Community 171 - "time-of-day.ts"
Cohesion: 0.33
Nodes (9): set(), browserTimeZone(), editConditionConfig(), isValidTimeZone(), isWithinTimeWindow(), LEGACY_CONDITION_TIMEZONE, listTimeZones(), minutesInTimeZone() (+1 more)

### Community 177 - "invoices"
Cohesion: 0.33
Nodes (6): idx_invoices_account_created, idx_invoices_contact, idx_products_account_active, idx_products_account_sku, invoices, products

### Community 178 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

### Community 203 - "flow-editor-state.tsx"
Cohesion: 0.35
Nodes (10): appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx, FlowEditorProvider() (+2 more)

### Community 204 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 205 - "BuilderNode"
Cohesion: 0.26
Nodes (9): NodeData, BuilderNode, applyEdgeConnection(), CanvasEdge, deriveCanvasEdges(), OutgoingSlot, outgoingSlots(), patchedConfigWithoutKey() (+1 more)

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
Cohesion: 0.33
Nodes (6): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, IMAGE_TEMPLATE

### Community 214 - "catalogue.ts"
Cohesion: 0.24
Nodes (9): Catalogue, CatalogueProduct, catalogueRef(), formatCatalogue(), loadBusinessName(), loadCatalogue(), MAX_CATALOGUE_PRODUCTS, rupees() (+1 more)

### Community 215 - "kpi-row.tsx"
Cohesion: 0.36
Nodes (7): KpiRow(), KpiTileSkeleton(), TargetBar(), Sparkline(), compare(), ratio(), seriesValues()

### Community 216 - "send-message.test.ts"
Cohesion: 0.25
Nodes (7): SendMessageParams, applyPendingMessageStatuses, CapturedWrites, expectSendError(), noDb(), sendTemplateMessage, TEMPLATE_ROW

### Community 217 - "invite/page.tsx"
Cohesion: 0.18
Nodes (8): ReferralSummary, InvitePage(), referralCode(), sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 218 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 219 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 220 - "Step2SelectAudience"
Cohesion: 0.22
Nodes (5): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), countOptedOutContacts()

### Community 222 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 223 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

### Community 224 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 226 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

### Community 227 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 228 - "document-click.ts"
Cohesion: 0.60
Nodes (3): DocumentClickInput, shouldDownloadDocumentClick(), plainClick

### Community 229 - "flows/cron/route.ts"
Cohesion: 0.23
Nodes (7): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual()

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6585`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1626 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `send-message.ts`, `getT`, `next`, `@supabase/supabase-js`, `createClient`, `whatsapp/config/route.ts`, `dashboard/page.tsx`, `create.ts`, `meta-api.ts`, `vision.ts`, `@supabase/supabase-js`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `use-auth.tsx`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tag-write.ts`, `api-context.ts`, `Button`, `broadcast-status.ts`, `flow-canvas.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `resolve-import-tags.ts`, `knowledge.ts`, `custom-business.ts`, `ai/types.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-source.ts`, `ssrf.ts`, `package.json`, `webhook/route.test.ts`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `toErrorResponse`, `interactive.ts`, `template-webhook.ts`, `builder-tree.test.ts`, `createInvoice`, `template-components.ts`, `flow-builder.tsx`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `overview.ts`, `template-header-handle.ts`, `usage/route.ts`, `flows/cron/route.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `Conversation`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `flows/[id]/route.test.ts`, `translate.ts`, `message-thread.tsx`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `contacts.ts`, `ai/config/route.ts`, `template-validators.ts`, `header-status-pills.tsx`, `proxy-response-headers.ts`, `phone-utils.ts`, `ai-usage.tsx`, `use-unread-notifications.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `business-reaction.ts`, `linkify-text.test.ts`, `inbox-filters.ts`, `flows/engine.test.ts`, `submit/route.ts`, `meta-send.test.ts`, `gallery.ts`, `error-screen.tsx`, `translate-request.ts`, `upload-media.ts`, `handoff-reply.ts`, `safety.ts`, `isUniqueViolation`, `time-of-day.ts`, `filename.ts`, `flow-editor-state.tsx`, `create.test.ts`, `BuilderNode`, `contactSearchFilter`, `scopes.ts`, `page-bounds.ts`, `template-message-view.ts`, `catalogue.ts`, `send-message.test.ts`, `invite/page.tsx`, `stage-sync.ts`, `next.config.ts`, `custom-value-writes.ts`, `account.test.ts`, `document-click.ts`, `flows/cron/route.ts`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6585` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.051871500147362214 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `header-status-pills.tsx`, `next`, `@supabase/supabase-js`, `types/index.ts`, `whatsapp/config/route.ts`, `useAuth`, `dashboard/page.tsx`, `invoice-dialog.tsx`, `@supabase/supabase-js`, `webhook/route.ts`, `submit/route.ts`, `cn`, `messages.test.ts`, `contacts/page.tsx`, `use-auth.tsx`, `db.ts`, `mode.ts`, `translate-request.ts`, `tag-write.ts`, `whatsapp/route.ts`, `api-context.ts`, `Button`, `use-theme.tsx`, `isUniqueViolation`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `toErrorResponse`, `flow-editor-state.tsx`, `flow-editor-state.tsx`, `usage/route.ts`, `next.config.ts`, `account.ts`, `message-thread.tsx`, `invitations/route.ts`, `flows/cron/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `billing/page.tsx`, `message-thread.tsx`, `dashboard-shell.tsx`, `translate-request.ts`, `contacts.ts`, `ai/config/route.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09634146341463415 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `webhook/route.ts` to `send-message.ts`, `phone-utils.ts`, `next`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `dashboard/page.tsx`, `broadcast-delivery-lease.ts`, `create.ts`, `business-reaction.ts`, `@supabase/supabase-js`, `submit/route.ts`, `use-auth.tsx`, `mode.ts`, `broadcast-core.ts`, `deliver.ts`, `tag-write.ts`, `api-context.ts`, `Button`, `broadcast-status.ts`, `isUniqueViolation`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `knowledge.ts`, `ai/types.ts`, `package.json`, `template-webhook.ts`, `create.test.ts`, `createInvoice`, `catalogue.ts`, `send-message.test.ts`, `overview.ts`, `flows/cron/route.ts`, `callback.ts`, `message-thread.tsx`, `account.ts`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `translate.ts`, `contacts.ts`, `ai/config/route.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.06804214223002635 - nodes in this community are weakly interconnected._
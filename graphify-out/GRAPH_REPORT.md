# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 791 files · ~614,221 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4993 nodes · 15329 edges · 223 communities (175 shown, 48 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `60a741cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- TemplateManager
- MessageTemplate
- getT
- checkRateLimit
- @supabase/supabase-js
- createClient
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- flow-builder.tsx
- dashboard/page.tsx
- translate-request.ts
- template-manager.tsx
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- media-lightbox.tsx
- auto-reply.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- flows/types.ts
- messages.test.ts
- cn
- messages.test.ts
- broadcasts/[id]/page.tsx
- use-auth.tsx
- Endpoints
- db.ts
- broadcast-core.ts
- contact-detail-view.tsx
- flows/engine.ts
- ssrf.ts
- whatsapp/route.ts
- tag-write.ts
- api-context.ts
- 001_initial_schema.sql
- dashboard/page.tsx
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
- message-bubble.tsx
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
- AiConfig
- translate.ts
- template-components.ts
- transcribe.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- context.ts
- template-header-handle.test.ts
- usage/route.ts
- flows/cron/route.ts
- requireApiKey
- callback.ts
- message-thread.tsx
- health/route.ts
- conversation-list.tsx
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- template-send-builder.ts
- integrations/page.tsx
- paged-query.ts
- step3-personalize.tsx
- ai_knowledge_chunks
- attributes
- compilerOptions
- @supabase/supabase-js
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/route.ts
- presence.ts
- flows/admin-client.ts
- message-thread.tsx
- useAuth
- WACRM — Real WhatsApp Go-Live Checklist
- translate-request.ts
- run-integrity.test.ts
- Step2SelectAudience
- contacts.ts
- Product
- ai/config/route.ts
- template-validators.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- use-total-unread.ts
- business-settings.tsx
- phone-utils.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- Card
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- broadcast-delivery-lease.ts
- public.claim_referral
- react
- contact/page.tsx
- welcome-defaults.ts
- AutomationTriggerType
- vitest
- message-volume-card.tsx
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
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- icuSignature
- next
- upload-media.ts
- SendListForm
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- safety.ts
- send-message.ts
- icu-safety.test.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- invoices
- events.ts
- postcss.config.mjs
- vercel.json
- flow-editor-state.tsx
- downloadCsv
- @dagrejs/dagre
- @dnd-kit/utilities
- linkifyjs@^4.4.0
- eslint.config.mjs
- page-bounds.ts
- pdf-lib
- proforma.ts
- tw-animate-css@^1.4.0
- @xyflow/react
- invite/page.tsx
- message_templates_account_name_language_key
- builder
- 014_message_templates_meta_integration.sql
- 028_webhook_endpoints.sql
- idx_whatsapp_config_registered_at

## God Nodes (most connected - your core abstractions)
1. `cn()` - 243 edges
2. `vitest` - 192 edges
3. `Button()` - 156 edges
4. `createClient()` - 153 edges
5. `react` - 149 edges
6. `next-intl` - 144 edges
7. `next` - 140 edges
8. `lucide-react` - 131 edges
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
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (223 total, 48 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (106): sonner, AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), ContactWithTags, PAGE_SIZE_OPTIONS (+98 more)

### Community 1 - "TemplateManager"
Cohesion: 0.15
Nodes (11): TemplatesPage(), emptyButton(), TemplateManager(), addButton(), buildSubmitPayload(), changeButtonType(), fetchTemplates(), handleDemoStatusChange() (+3 more)

### Community 2 - "MessageTemplate"
Cohesion: 0.18
Nodes (13): Step1Props, Step3Props, TemplatePickerProps, baseLanguage(), renderTemplateBody(), ResolvedTemplate, pick(), templateBodyParams() (+5 more)

### Community 3 - "getT"
Cohesion: 0.16
Nodes (26): MAX_OUTPUT_TOKENS, AnthropicResponse, generateAnthropic(), normalizeForAnthropic(), t, allowedPrivateHosts(), generateOpenAiCompatible(), request() (+18 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.08
Nodes (48): RFC-6585, DELETE(), t, DELETE(), t, Params, POST(), t (+40 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.10
Nodes (36): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+28 more)

### Community 6 - "createClient"
Cohesion: 0.06
Nodes (48): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft() (+40 more)

### Community 7 - "types/index.ts"
Cohesion: 0.12
Nodes (30): appendResults(), AutomationContext, AwaitingReplyInput, evaluateCondition(), executeAutomation(), executeStepsFrom(), finalizeLog(), interpolate() (+22 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (44): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+36 more)

### Community 10 - "flow-builder.tsx"
Cohesion: 0.13
Nodes (31): ConditionEditor(), EntryPicker(), FlowBuilder(), KeywordsInput(), NodeConfigWithAdvanced(), TriggerPanel(), NextNodeRow(), NodeKeySelect() (+23 more)

### Community 11 - "dashboard/page.tsx"
Cohesion: 0.21
Nodes (9): ActivityFeedProps, groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB, loadActivity(), ActivityItem (+1 more)

### Community 12 - "translate-request.ts"
Cohesion: 0.12
Nodes (22): looksLikeUuid(), POST(), rpcErrorToResponse(), t, POST(), POST(), POST(), createRazorpayOrder() (+14 more)

### Community 13 - "template-manager.tsx"
Cohesion: 0.10
Nodes (20): CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyForm, HEADER_FORMATS, HeaderFormat, STATUS_GROUPS, StatusFilter (+12 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (48): NewRecipient, attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+40 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 17 - "media-lightbox.tsx"
Cohesion: 0.13
Nodes (20): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+12 more)

### Community 18 - "auto-reply.ts"
Cohesion: 0.15
Nodes (18): supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply(), record(), hasNewerInbound(), sendHoldingReply(), showTypingIndicator() (+10 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.11
Nodes (37): ExtractedInbound, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+29 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.19
Nodes (34): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, account_invitations, accounts (+26 more)

### Community 22 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.16
Nodes (11): Catalogue, IcuParseError, loadCatalogue(), loadKeys(), loadLeaves(), walk(), MESSAGES_DIR, PARTIAL_LOCALES (+3 more)

### Community 24 - "cn"
Cohesion: 0.05
Nodes (53): @base-ui/react, class-variance-authority, InviteRole, RolePage(), ROLES, STEPS, KIND_ICON, PAGE_SIZES (+45 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.12
Nodes (8): migrations, migrationsDir, migrations, migrationsDir, tablesWithoutDomainData, sql, refreshedCookies, ROTATED

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.11
Nodes (32): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+24 more)

### Community 27 - "use-auth.tsx"
Cohesion: 0.14
Nodes (27): RequireRole(), RequireRoleProps, ApiKeysSettings(), fmtDate(), keyStatus(), AccountStatus, AccountSummary, AuthContext (+19 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.14
Nodes (28): DELETE(), dynamic, GET(), POST(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview() (+20 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (31): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+23 more)

### Community 31 - "contact-detail-view.tsx"
Cohesion: 0.07
Nodes (42): AgentsPage(), Tab, handleBulkTag(), AiPlayground(), handleKeyDown(), send(), Turn, ContactDetailView() (+34 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.12
Nodes (18): applyDemoStatusUpdates(), extractInboundMessages(), maxDuration, h, stopBody, POST(), POST(), AdminLike (+10 more)

### Community 35 - "tag-write.ts"
Cohesion: 0.16
Nodes (16): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+8 more)

### Community 36 - "api-context.ts"
Cohesion: 0.10
Nodes (26): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), API_SCOPES, ApiScope (+18 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.08
Nodes (30): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+22 more)

### Community 38 - "dashboard/page.tsx"
Cohesion: 0.06
Nodes (73): DashboardPage(), DashboardPageInner(), FreePlanBanner(), ActivityFeed(), relativeTime(), AttentionRow(), TileBody(), Tone (+65 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (27): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+19 more)

### Community 40 - "broadcasts"
Cohesion: 0.09
Nodes (32): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+24 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (26): devanagari, inter, metadata, RootLayout(), viewport, noopSubscribe(), ThemedToaster(), useIsClient() (+18 more)

### Community 42 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (23): allowedPredecessors(), broadcastStatusConfig, getRecipientStatus(), isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+15 more)

### Community 43 - "flow-canvas.tsx"
Cohesion: 0.13
Nodes (24): NodeCard(), ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, slotColor(), nodeColors(), NodeIconChip() (+16 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.07
Nodes (46): BrowserNotificationsListener(), onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime() (+38 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.18
Nodes (18): GET(), GET(), GET(), fakeSupabase(), mocks, serializeMessage(), buildPage(), Cursor (+10 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "deal-form.tsx"
Cohesion: 0.13
Nodes (25): INDIAN_DEFAULT_STAGES, DealCard(), DealCardProps, formatDate(), initials(), useNow(), DealFormProps, computeStageProbability() (+17 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.4.0, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 52 - "knowledge.ts"
Cohesion: 0.15
Nodes (12): chunkText(), aiRequestTimeoutMs(), EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+4 more)

### Community 53 - "create.ts"
Cohesion: 0.06
Nodes (57): AccountRow, clip(), createInvoice(), CreateInvoiceInput, INVOICE_BUCKET, localIsoDate(), ACCOUNT, BASE (+49 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.10
Nodes (37): POST(), BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo() (+29 more)

### Community 55 - "ai/types.ts"
Cohesion: 0.11
Nodes (25): POST(), t, POST(), t, AI_PROVIDER_DEFAULT_MODEL, buildSystemPrompt(), buildTurnReminder(), HANDOFF_SENTINEL (+17 more)

### Community 56 - "template-gallery.tsx"
Cohesion: 0.17
Nodes (21): COVERS, initialIndustry(), renderBody(), TEMPLATE_ICONS, TemplateCard(), TemplateCover(), TemplateGallery(), demoIndustry() (+13 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-sources-settings.tsx"
Cohesion: 0.14
Nodes (22): fetchLeadSources(), LeadSourcesSettings(), addSource(), copyLink(), refresh(), removeSource(), LoadResult, QrBlock() (+14 more)

### Community 60 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.14
Nodes (24): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+16 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (22): author, bugs, url, @dnd-kit/core@^6.3.1, qrcode@^1.5.4, react-dom@19.2.4, description, engines (+14 more)

### Community 63 - "profiles"
Cohesion: 0.13
Nodes (18): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), idx_notifications_user_created, idx_notifications_user_unread, notify_conversation_assigned(), on_conversation_assigned (+10 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "automation-builder.tsx"
Cohesion: 0.04
Nodes (71): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), AutomationBuilder(), addStepAt(), deleteStepAt(), moveStepAt() (+63 more)

### Community 66 - "billing/page.tsx"
Cohesion: 0.13
Nodes (13): BillingPage(), buy(), PaymentsTable(), PLAN_RANK, TABS, PurchasableItem, CheckoutError, CheckoutOutcome (+5 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.11
Nodes (24): Step2Props, Step4Props, BroadcastApiResult, BroadcastPayload, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted (+16 more)

### Community 68 - "message-bubble.tsx"
Cohesion: 0.05
Nodes (59): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageBubbleProps, MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader() (+51 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.09
Nodes (27): GET(), claimPendingExecution(), ExecuteArgs, expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply() (+19 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (31): Account, ActivityLog, AssignConversationStepConfig, AutomationLog, AutomationLogStatus, AutomationLogStepResult, AutomationStep, ConditionStepConfig (+23 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.08
Nodes (42): GET(), POST(), t, GET(), ProfileRow, t, DELETE(), PATCH() (+34 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.17
Nodes (17): FlowEditorPage(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia(), View (+9 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (16): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+8 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.09
Nodes (22): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_conversations_account (+14 more)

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
Cohesion: 0.15
Nodes (11): AiConfig(), buildBody(), embeddingsKeyPayload(), handleSave(), handleTest(), keyPayload(), AiKnowledgeCard(), cancelEdit() (+3 more)

### Community 81 - "translate.ts"
Cohesion: 0.26
Nodes (6): buildHandoffSummary(), truncate(), Catalogue, loadCatalogue(), Translate, TranslateValues

### Community 82 - "template-components.ts"
Cohesion: 0.19
Nodes (14): TemplateFormData, LibraryContent, buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload() (+6 more)

### Community 83 - "transcribe.ts"
Cohesion: 0.35
Nodes (10): loadAiConfig(), audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs() (+2 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.21
Nodes (8): handleRemove(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus, fetchAiAccountStatus(), invalidateAiAccountStatus(), statusCache, LIVE, OFF

### Community 85 - "steps"
Cohesion: 0.10
Nodes (20): name, runs-on, steps, concurrency, cancel-in-progress, group, jobs, apply (+12 more)

### Community 86 - "compilerOptions"
Cohesion: 0.07
Nodes (30): LanguageSwitcher(), choose(), AppLocale, isAppLocale(), LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES (+22 more)

### Community 87 - "flows/validate.ts"
Cohesion: 0.18
Nodes (17): AUTO_ADVANCING_NODE_TYPES, MAX_AUTO_ADVANCING_CHAIN, findAutoAdvancingCycles(), successors(), visit(), FlowInput, longestAutoAdvancingChain(), lengthFrom() (+9 more)

### Community 88 - "devDependencies"
Cohesion: 0.10
Nodes (20): devDependencies, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/qrcode@^1.5.6, @types/react@^19 (+12 more)

### Community 89 - "context.ts"
Cohesion: 0.19
Nodes (9): buildConversationContext(), CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker(), toModelText(), VOICE_NOTE_PREFIX (+1 more)

### Community 90 - "template-header-handle.test.ts"
Cohesion: 0.25
Nodes (4): calls, uploadResumableMedia(), RFC-1918, uploadedAs()

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 93 - "requireApiKey"
Cohesion: 0.16
Nodes (31): GET(), maxDuration, POST(), GET(), PATCH(), POST(), GET(), params (+23 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.21
Nodes (15): InboxPage(), InboxPageInner(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp(), isTempMessage() (+7 more)

### Community 96 - "health/route.ts"
Cohesion: 0.23
Nodes (11): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, getPhoneNumberHealth(), MessagingLimit, parseMessagingLimit() (+3 more)

### Community 97 - "conversation-list.tsx"
Cohesion: 0.10
Nodes (33): ConversationItemProps, ConversationListProps, STATUS_COLORS, MessageActionsProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions (+25 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.25
Nodes (14): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS (+6 more)

### Community 101 - "template-send-builder.ts"
Cohesion: 0.28
Nodes (9): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+1 more)

### Community 102 - "integrations/page.tsx"
Cohesion: 0.27
Nodes (6): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), useWhatsAppHealth()

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "step3-personalize.tsx"
Cohesion: 0.22
Nodes (9): contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT, Step3Personalize(), VariableMapping (+1 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (13): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at, public.match_ai_knowledge_fts() (+5 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "@supabase/supabase-js"
Cohesion: 0.29
Nodes (4): @supabase/supabase-js, claimFirstInboundMessage(), reopenClosedConversation(), Recorded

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
Cohesion: 0.16
Nodes (19): AudienceType, countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds(), fetchExcludedIds() (+11 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/route.ts"
Cohesion: 0.16
Nodes (17): BillingSummary, EMPTY, PaymentRow, metadata, PricingPage(), CREDIT_PACKS, effectivePlan(), parseItem() (+9 more)

### Community 116 - "presence.ts"
Cohesion: 0.21
Nodes (12): PresenceMap, UsePresenceResult, formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel(), PresenceRow (+4 more)

### Community 117 - "flows/admin-client.ts"
Cohesion: 0.29
Nodes (6): handleClearDemoAndConnect(), disableDemoModeBrowser(), isDemoEnvForced(), createDemoServerClient(), createDemoClientFromTransport(), middleware()

### Community 118 - "message-thread.tsx"
Cohesion: 0.05
Nodes (71): AutomationCard(), TEMPLATE_ICON, TEMPLATE_ORDER, ContactsPage(), handleExportCsv(), PipelinesPage(), AddButton(), AddNodeButton() (+63 more)

### Community 119 - "useAuth"
Cohesion: 0.06
Nodes (46): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton() (+38 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "translate-request.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (16): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+8 more)

### Community 124 - "contacts.ts"
Cohesion: 0.12
Nodes (22): mocks, fakeSupabase(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError, ContactInput (+14 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "ai/config/route.ts"
Cohesion: 0.14
Nodes (23): bad(), DELETE(), GET(), POST(), t, h, post(), POST() (+15 more)

### Community 127 - "template-validators.ts"
Cohesion: 0.33
Nodes (16): assertBodyContiguous(), countButtonsByType(), extractTemplateVariables(), extractVariableIndices(), HeaderValidationResult, isNamedVariable(), t, TEMPLATE_LIMITS (+8 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 130 - "business-settings.tsx"
Cohesion: 0.47
Nodes (6): handleSave(), TIMEZONE_OPTIONS, buildUpiLink(), isValidUpiId(), normalizeUpiId(), UpiLinkInput

### Community 131 - "phone-utils.ts"
Cohesion: 0.22
Nodes (16): saveDetails(), checkDuplicate(), handleImport(), dedupeByPhone(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey() (+8 more)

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

### Community 136 - "Card"
Cohesion: 0.12
Nodes (38): ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner() (+30 more)

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "flows/meta-send.ts"
Cohesion: 0.14
Nodes (30): engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta(), t (+22 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "broadcast-delivery-lease.ts"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

### Community 141 - "public.claim_referral"
Cohesion: 0.14
Nodes (13): credit_transactions, idx_credit_transactions_account_created, idx_credit_transactions_one_reward, public.account_credit_balance(), public.claim_referral(), public.claim_referral(), public.credit_referral_on_whatsapp_connect(), public.grant_referral_reward() (+5 more)

### Community 142 - "react"
Cohesion: 0.05
Nodes (55): lucide-react, next-intl, react, ProjectsPage(), SettingsPage(), SettingsPageInner(), LockedFeatureCard(), ContactsGettingStarted() (+47 more)

### Community 143 - "contact/page.tsx"
Cohesion: 0.19
Nodes (17): AuthLayout(), metadata, ContactPage(), metadata, LegalLayout(), metadata, PrivacyPage(), metadata (+9 more)

### Community 144 - "welcome-defaults.ts"
Cohesion: 0.33
Nodes (7): applyPreset(), previewWelcome(), W, WELCOME_LANGS, WELCOME_MAX, welcomeDefault(), WelcomeLang

### Community 145 - "AutomationTriggerType"
Cohesion: 0.36
Nodes (7): EditAutomationPage(), load(), BuilderInitial, fromServerSteps(), ServerStepNode, DispatchInput, AutomationTriggerType

### Community 146 - "vitest"
Cohesion: 0.07
Nodes (18): vitest, saveCustomFields(), handleContextMenu(), ROW, BuilderCall, createClient, makeClient(), CustomValueRow (+10 more)

### Community 147 - "message-volume-card.tsx"
Cohesion: 0.39
Nodes (6): MessageVolumeCard(), Stat(), View, bucketDate(), busiestBucket(), busiestHours()

### Community 148 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 149 - "submit/route.ts"
Cohesion: 0.07
Nodes (31): DELETE(), EDITABLE_STATUSES, isDryRun(), PATCH(), t, makeSupabaseMock(), builder(), meta (+23 more)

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
Cohesion: 0.18
Nodes (8): ButtonsEditor(), add(), Field(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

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

### Community 161 - "icuSignature"
Cohesion: 0.61
Nodes (8): icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek(), readIdent(), skipWs()

### Community 162 - "next"
Cohesion: 0.06
Nodes (36): nextConfig, SECURITY_HEADERS, withNextIntl, next, POST(), t, DELETE(), GET() (+28 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.14
Nodes (18): handleLogoUpload(), handleHeaderMediaFile(), buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, uploadAccountMedia(), UploadAccountMediaResult (+10 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 170 - "send-message.ts"
Cohesion: 0.09
Nodes (29): POST(), mocks, isUniqueViolation(), findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script (+21 more)

### Community 171 - "icu-safety.test.ts"
Cohesion: 0.33
Nodes (5): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles()

### Community 177 - "invoices"
Cohesion: 0.39
Nodes (6): idx_invoices_account_created, idx_invoices_contact, idx_products_account_active, idx_products_account_sku, invoices, products

### Community 178 - "events.ts"
Cohesion: 0.67
Nodes (4): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS

### Community 203 - "flow-editor-state.tsx"
Cohesion: 0.17
Nodes (21): NodeData, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx (+13 more)

### Community 204 - "downloadCsv"
Cohesion: 0.50
Nodes (4): handleExportContacts(), handleExportConversations(), csvCell(), downloadCsv()

### Community 208 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 209 - "page-bounds.ts"
Cohesion: 0.67
Nodes (4): lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 214 - "proforma.ts"
Cohesion: 0.13
Nodes (19): Catalogue, CatalogueProduct, catalogueRef(), formatCatalogue(), loadBusinessGrounding(), loadBusinessName(), loadCatalogue(), MAX_CATALOGUE_PRODUCTS (+11 more)

### Community 217 - "invite/page.tsx"
Cohesion: 0.17
Nodes (7): InvitePage(), referralCode(), sql, creditsToInr(), REFERRAL_REWARD_CREDITS, referralCredits(), withRunningBalance()

### Community 227 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

## Knowledge Gaps
- **7 isolated node(s):** `PATH`, `RFC-4180`, `RFC-6585`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1643 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `Button`, `MessageTemplate`, `getT`, `checkRateLimit`, `@supabase/supabase-js`, `types/index.ts`, `whatsapp/config/route.ts`, `dashboard/page.tsx`, `template-manager.tsx`, `meta-api.ts`, `vision.ts`, `auto-reply.ts`, `webhook/route.ts`, `messages.test.ts`, `messages.test.ts`, `use-auth.tsx`, `broadcast-core.ts`, `contact-detail-view.tsx`, `ssrf.ts`, `whatsapp/route.ts`, `tag-write.ts`, `api-context.ts`, `dashboard/page.tsx`, `broadcast-status.ts`, `flow-canvas.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `deal-form.tsx`, `resolve-import-tags.ts`, `knowledge.ts`, `create.ts`, `custom-business.ts`, `ai/types.ts`, `template-gallery.tsx`, `peek-result.ts`, `lead-sources-settings.tsx`, `sync/route.ts`, `automations/new/page.tsx`, `package.json`, `webhook/route.test.ts`, `automation-builder.tsx`, `use-broadcast-sending.ts`, `message-bubble.tsx`, `automations/engine.test.ts`, `toErrorResponse`, `interactive.ts`, `template-webhook.ts`, `translate.ts`, `template-components.ts`, `transcribe.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `context.ts`, `template-header-handle.test.ts`, `usage/route.ts`, `flows/cron/route.ts`, `requireApiKey`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `conversation-list.tsx`, `invitations/route.ts`, `template-send-builder.ts`, `paged-query.ts`, `@supabase/supabase-js`, `broadcast-audience.ts`, `flows/[id]/route.test.ts`, `billing/route.ts`, `presence.ts`, `message-thread.tsx`, `translate-request.ts`, `run-integrity.test.ts`, `Step2SelectAudience`, `contacts.ts`, `ai/config/route.ts`, `template-validators.ts`, `use-total-unread.ts`, `business-settings.tsx`, `phone-utils.ts`, `use-unread-notifications.ts`, `dispatch.test.ts`, `broadcast-delivery-lease.ts`, `react`, `welcome-defaults.ts`, `flows/engine.test.ts`, `submit/route.ts`, `meta-send.test.ts`, `gallery.ts`, `error-screen.tsx`, `next`, `upload-media.ts`, `safety.ts`, `send-message.ts`, `icu-safety.test.ts`, `events.ts`, `flow-editor-state.tsx`, `page-bounds.ts`, `proforma.ts`, `invite/page.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **What connects `PATH`, `RFC-4180`, `RFC-6585` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.044642857142857144 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `checkRateLimit`, `@supabase/supabase-js`, `createClient`, `Card`, `whatsapp/config/route.ts`, `translate-request.ts`, `react`, `contact/page.tsx`, `AutomationTriggerType`, `media-lightbox.tsx`, `webhook/route.ts`, `submit/route.ts`, `cn`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `db.ts`, `broadcast-core.ts`, `contact-detail-view.tsx`, `whatsapp/route.ts`, `tag-write.ts`, `dashboard/page.tsx`, `use-theme.tsx`, `send-message.ts`, `browser-notify.ts`, `dependencies`, `custom-business.ts`, `ai/types.ts`, `sync/route.ts`, `automations/new/page.tsx`, `package.json`, `automation-builder.tsx`, `billing/page.tsx`, `automations/engine.test.ts`, `toErrorResponse`, `flow-editor-state.tsx`, `flow-editor-state.tsx`, `compilerOptions`, `usage/route.ts`, `flows/cron/route.ts`, `requireApiKey`, `health/route.ts`, `conversation-list.tsx`, `invitations/route.ts`, `integrations/page.tsx`, `billing/route.ts`, `message-thread.tsx`, `useAuth`, `translate-request.ts`, `ai/config/route.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `checkRateLimit` be split into smaller, more focused modules?**
  _Cohesion score 0.0773405698778833 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `@supabase/supabase-js` to `Button`, `MessageTemplate`, `phone-utils.ts`, `checkRateLimit`, `@supabase/supabase-js`, `types/index.ts`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `dashboard/page.tsx`, `translate-request.ts`, `broadcast-delivery-lease.ts`, `vitest`, `webhook/route.ts`, `submit/route.ts`, `use-auth.tsx`, `supabase-adapter.ts`, `broadcast-core.ts`, `ssrf.ts`, `tag-write.ts`, `api-context.ts`, `dashboard/page.tsx`, `broadcast-status.ts`, `send-message.ts`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `knowledge.ts`, `create.ts`, `ai/types.ts`, `package.json`, `message-bubble.tsx`, `toErrorResponse`, `template-webhook.ts`, `proforma.ts`, `context.ts`, `flows/cron/route.ts`, `callback.ts`, `conversation-list.tsx`, `paged-query.ts`, `broadcast-audience.ts`, `presence.ts`, `flows/admin-client.ts`, `contacts.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `@supabase/supabase-js` be split into smaller, more focused modules?**
  _Cohesion score 0.09898242368177614 - nodes in this community are weakly interconnected._
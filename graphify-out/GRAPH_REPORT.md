# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 764 files · ~595,946 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4851 nodes · 14824 edges · 228 communities (184 shown, 44 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a77de130`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- broadcasts/new/page.tsx
- send-message.ts
- openai-compatible.ts
- checkRateLimit
- @supabase/supabase-js
- createClient
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- Input
- automation-builder.tsx
- broadcast-status.ts
- create.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- builder
- auto-reply.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- ContactsPage
- messages.test.ts
- cn
- messages.test.ts
- broadcasts/[id]/page.tsx
- phone-utils.ts
- Endpoints
- db.ts
- broadcast-core.ts
- mode.ts
- flows/engine.ts
- deliver.ts
- whatsapp/route.ts
- tags/route.ts
- api-context.ts
- 001_initial_schema.sql
- button.tsx
- conversations
- broadcasts
- use-theme.tsx
- requireApiKey
- contacts/page.tsx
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
- toErrorResponse
- interactive.ts
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- requireRole
- package.json
- broadcast-status.ts
- defaults.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- useAuth
- money-tools-dialogs.tsx
- usage/route.ts
- flows/cron/route.ts
- events.ts
- callback.ts
- message-thread.tsx
- whatsapp-health-chip.tsx
- broadcasts/[id]/page.tsx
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
- ai/types.ts
- knowledge/[id]/route.ts
- dropdown-menu.tsx
- locales.ts
- WACRM — Real WhatsApp Go-Live Checklist
- business-reaction.ts
- logs/page.tsx
- Step2SelectAudience
- Message
- Product
- next
- MessageTemplate
- WACRM — WhatsApp Business CRM for Indian SMBs
- ref_node_crypto
- custom-value-writes.ts
- roles.ts
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- template-header-handle.test.ts
- use-unread-notifications.ts
- flows/meta-send.ts
- dispatch.test.ts
- safety.ts
- stage-sync.ts
- wa-identity.ts
- submit/route.ts
- business-reaction.ts
- library.ts
- vitest
- translate.ts
- contacts/route.test.ts
- sync/route.ts
- template-components.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- isUniqueViolation
- contact_links
- dashboard-shell.tsx
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- transcribe.ts
- translate-request.ts
- upload-media.ts
- template-gallery.tsx
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- es-context.test.ts
- contacts.ts
- tags/route.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- inbox/conversations.ts
- filename.ts
- postcss.config.mjs
- vercel.json
- tag-events.ts
- create.test.ts
- flow-canvas.tsx
- contactSearchFilter
- meta-send.test.ts
- knowledge.ts
- addContactTag
- template-message-view.ts
- CustomFieldsPanel
- notifications
- pipeline-board.tsx
- eslint.config.mjs
- words.ts
- handleOpenChange
- builder
- clsx
- repository
- linkify-react
- opus-recorder
- message_templates_account_name_language_key
- react-dom
- @supabase/ssr

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 186 edges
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
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (228 total, 44 thin omitted)

### Community 0 - "Button"
Cohesion: 0.04
Nodes (108): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER, PAGE_SIZE_OPTIONS (+100 more)

### Community 1 - "broadcasts/new/page.tsx"
Cohesion: 0.11
Nodes (14): FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft(), steps, Step1ChooseTemplate(), fetchTemplates(), Step2SelectAudience() (+6 more)

### Community 2 - "send-message.ts"
Cohesion: 0.07
Nodes (37): Step1Props, MessageComposerProps, TemplatePickerProps, InteractiveBuilderProps, TemplateFormData, SendInteractiveArgs, InteractiveMessagePayload, MEDIA_KINDS (+29 more)

### Community 3 - "openai-compatible.ts"
Cohesion: 0.17
Nodes (24): AnthropicResponse, generateAnthropic(), normalizeForAnthropic(), t, allowedPrivateHosts(), generateOpenAiCompatible(), request(), isReasoningModel() (+16 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.07
Nodes (48): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+40 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.10
Nodes (37): POST(), t, DELETE(), GET(), PATCH(), t, chain(), h (+29 more)

### Community 6 - "createClient"
Cohesion: 0.04
Nodes (76): date-fns, sonner, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow (+68 more)

### Community 7 - "types/index.ts"
Cohesion: 0.09
Nodes (43): GET(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), ExecuteArgs, executeStepsFrom(), expireAwaitingReplies() (+35 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.05
Nodes (59): BroadcastResult, POST(), t, DELETE(), GET(), metaFailure(), POST(), resolveAccountId() (+51 more)

### Community 10 - "Input"
Cohesion: 0.04
Nodes (75): TemplatesPage(), ConditionEditor(), contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT (+67 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.07
Nodes (49): ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), save(), AutomationResources, blankConfig(), BranchColumn() (+41 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.19
Nodes (12): isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), flagBroadcastReply(), isReplyAttributable(), LatestBroadcastRecipient, RecipientStatusEvent (+4 more)

### Community 13 - "create.ts"
Cohesion: 0.14
Nodes (29): AccountRow, clip(), createInvoice(), CreateInvoiceInput, CreateInvoiceResult, INVOICE_BUCKET, computeInvoice(), financialYear() (+21 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (47): NewRecipient, attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs (+39 more)

### Community 16 - "vision.ts"
Cohesion: 0.26
Nodes (13): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+5 more)

### Community 18 - "auto-reply.ts"
Cohesion: 0.13
Nodes (30): POST(), t, POST(), t, supabaseAdmin(), AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+22 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.11
Nodes (29): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+21 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.11
Nodes (37): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+29 more)

### Community 22 - "ContactsPage"
Cohesion: 0.13
Nodes (6): ContactsPage(), handleExportCsv(), lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "cn"
Cohesion: 0.05
Nodes (46): @base-ui/react, BillingPage(), InvitePage(), referralCode(), EditorHeader(), StatusChip(), AiThreadBanner(), AiThreadBannerProps (+38 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.10
Nodes (12): icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir, migrations (+4 more)

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.15
Nodes (14): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+6 more)

### Community 27 - "phone-utils.ts"
Cohesion: 0.28
Nodes (12): checkDuplicate(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant(), isValidE164() (+4 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.16
Nodes (25): dynamic, GET(), POST(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated() (+17 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, createBroadcast(), CreateBroadcastParams (+22 more)

### Community 31 - "mode.ts"
Cohesion: 0.17
Nodes (16): DELETE(), POST(), POST(), resetDemoDb(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+8 more)

### Community 32 - "flows/engine.ts"
Cohesion: 0.05
Nodes (73): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), dispatchInboundToFlows(), endRun() (+65 more)

### Community 33 - "deliver.ts"
Cohesion: 0.09
Nodes (23): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+15 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.14
Nodes (17): applyDemoStatusUpdates(), extractInboundMessages(), GET(), maxDuration, h, stopBody, POST(), recordActivity() (+9 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.32
Nodes (8): addContactTagIfAbsent(), assertContactAndTagOwnership(), ContactTagWriteError, ContactTagWriteInput, removeContactTag(), t, FakeOptions, input

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (23): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+15 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "button.tsx"
Cohesion: 0.06
Nodes (95): lucide-react, next-intl, react, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage() (+87 more)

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
Cohesion: 0.20
Nodes (25): GET(), maxDuration, POST(), GET(), GET(), params, GET(), POST() (+17 more)

### Community 43 - "contacts/page.tsx"
Cohesion: 0.08
Nodes (39): AgentsPage(), Tab, ContactWithTags, AiPlayground(), handleKeyDown(), send(), ContactDetailView(), copyPhone() (+31 more)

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

### Community 49 - "overview.ts"
Cohesion: 0.05
Nodes (63): KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS, Sparkline(), DealCard() (+55 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2, linkifyjs@^4.4.0 (+21 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.11
Nodes (16): handleImport(), assignImportedContactTags(), ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult (+8 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.25
Nodes (13): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+5 more)

### Community 53 - "pdf.ts"
Cohesion: 0.12
Nodes (16): INVOICE_KIND_TITLES, A4, ACCENT, Column, COLUMNS, FONT_DIR, formatDate(), formatQty() (+8 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "wa-identity.ts"
Cohesion: 0.24
Nodes (10): cleanBsuid(), cleanUsername(), isBusinessScopedUserId(), resolveInboundIdentity(), LEGACY_CONTACT, USERNAME_ONLY_CONTACT, WaContactPayload, WaIdentity (+2 more)

### Community 56 - "template-validators.ts"
Cohesion: 0.37
Nodes (14): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, baseValid, validateBody() (+6 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.16
Nodes (16): ExtractedInbound, WhatsAppMessage, copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes() (+8 more)

### Community 60 - "broadcasts/page.tsx"
Cohesion: 0.26
Nodes (15): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), Table() (+7 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.12
Nodes (27): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderInitial, BuilderStep, set() (+19 more)

### Community 62 - "InteractiveBuilder"
Cohesion: 0.19
Nodes (7): ButtonsEditor(), add(), ListEditor(), addRow(), addSection(), allRowIds(), nextId()

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (17): POST(), from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl (+9 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.11
Nodes (21): EditAutomationPage(), load(), addStepAt(), deleteStepAt(), updateStep(), cid(), fromServerSteps(), newStepId() (+13 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.18
Nodes (21): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+13 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.15
Nodes (18): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+10 more)

### Community 68 - "download.ts"
Cohesion: 0.13
Nodes (21): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.13
Nodes (11): STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), resolve(), step() (+3 more)

### Community 70 - "types/index.ts"
Cohesion: 0.06
Nodes (35): RequireRoleProps, Member, DraftState, AuthContextValue, Profile, AccountContext, AccountRole, t (+27 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.09
Nodes (32): GET(), POST(), t, GET(), ProfileRow, t, GET(), PATCH() (+24 more)

### Community 73 - "interactive.ts"
Cohesion: 0.13
Nodes (20): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload (+12 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.13
Nodes (31): FlowEditorPage(), EntryPicker(), FlowBuilder(), KeywordsInput(), NodeCard(), NodeConfigWithAdvanced(), FlowEditorShell(), LEGEND_TYPES (+23 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (16): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+8 more)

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

### Community 80 - "requireRole"
Cohesion: 0.17
Nodes (17): POST(), DELETE(), GET(), isValidFallbackPolicy(), PUT(), PutBody, requireOwnership(), t (+9 more)

### Community 81 - "package.json"
Cohesion: 0.09
Nodes (21): author, bugs, url, @dagrejs/dagre@^3.1.3, qrcode@^1.5.4, recharts@^3.10.1, tailwind-merge@^3.7.0, description (+13 more)

### Community 82 - "broadcast-status.ts"
Cohesion: 0.26
Nodes (11): allowedPredecessors(), broadcastStatusConfig, getBroadcastStatus(), getRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER (+3 more)

### Community 83 - "defaults.ts"
Cohesion: 0.13
Nodes (18): CONTENT_TYPES, DbMessage, IMAGE_NOT_VIEWED, IMAGE_PREFIX, isSticker(), toModelText(), VOICE_NOTE_PREFIX, AI_PROVIDER_DEFAULT_MODEL (+10 more)

### Community 84 - "account-status-cache.test.ts"
Cohesion: 0.14
Nodes (13): buildBody(), embeddingsKeyPayload(), handleRemove(), handleSave(), handleTest(), keyPayload(), AI_ACCOUNT_STATUS_TTL_MS, AiAccountStatus (+5 more)

### Community 85 - "steps"
Cohesion: 0.10
Nodes (20): name, runs-on, steps, concurrency, cancel-in-progress, group, jobs, apply (+12 more)

### Community 86 - "compilerOptions"
Cohesion: 0.12
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 87 - "flows/validate.ts"
Cohesion: 0.19
Nodes (16): MAX_AUTO_ADVANCING_CHAIN, findAutoAdvancingCycles(), successors(), visit(), FlowInput, longestAutoAdvancingChain(), lengthFrom(), NodeInput (+8 more)

### Community 88 - "devDependencies"
Cohesion: 0.10
Nodes (20): devDependencies, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/qrcode@^1.5.6, @types/react@^19 (+12 more)

### Community 89 - "useAuth"
Cohesion: 0.04
Nodes (64): ProjectsPage(), InviteRole, RolePage(), ROLES, STEPS, SettingsPage(), SettingsPageInner(), RequireRole() (+56 more)

### Community 90 - "money-tools-dialogs.tsx"
Cohesion: 0.20
Nodes (15): AppointmentDialogProps, CatalogueDialogProps, CatalogueItem, detectBusinessTypeFromBrowser(), PaymentLinkDialogProps, BusinessSettings(), handleExportContacts(), handleExportConversations() (+7 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (20): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closeActiveRun() (+12 more)

### Community 93 - "events.ts"
Cohesion: 0.52
Nodes (5): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS, WebhookEvent

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.21
Nodes (16): InboxPage(), InboxPageInner(), useRealtime(), applyMessageUpdate(), applyRealtimeInsert(), confirmedSendUpdate(), createdAtMs(), isPendingTemp() (+8 more)

### Community 96 - "whatsapp-health-chip.tsx"
Cohesion: 0.31
Nodes (6): DOT_CLASS, MessagingLimit, parseMessagingLimit(), parseQualityRating(), PhoneHealth, QualityRating

### Community 97 - "broadcasts/[id]/page.tsx"
Cohesion: 0.20
Nodes (10): acquireWizardDeliveryLease(), callLeaseRpc(), DELIVERY_LOCK_STALE_MS, DeliveryLeaseResult, LEASE_RPC_ATTEMPTS, LEASE_RPC_BACKOFF_MS, renewWizardDeliveryLease(), Sleep (+2 more)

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
Cohesion: 0.16
Nodes (12): Icon, IntegrationsPage(), LIVE, SOON, ConnectWhatsAppCard(), BADGE, DOT, HeaderStatusPills() (+4 more)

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
Nodes (16): AudienceType, countAudience(), CsvAudienceRow, CustomFieldFilter, CustomFieldOperator, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds() (+8 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.08
Nodes (20): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+12 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.20
Nodes (11): TABS, TERM_MONTHS, CardDef, CARDS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan (+3 more)

### Community 116 - "ai/types.ts"
Cohesion: 0.17
Nodes (11): ARGS, h, GenerateArgs, parseGeneration(), StoredAiCredentials, AiConfig, AiProvider, AiUsage (+3 more)

### Community 117 - "knowledge/[id]/route.ts"
Cohesion: 0.19
Nodes (16): DELETE(), GET(), Params, PATCH(), t, describeError(), POST(), t (+8 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.13
Nodes (31): AutomationCard(), AddButton(), NEW_ITEMS, OverviewHeader(), partOfDay(), WhatsAppHealthChip(), AddNodeButton(), CanvasAddNodeButton() (+23 more)

### Community 119 - "locales.ts"
Cohesion: 0.17
Nodes (12): choose(), AppLocale, isAppLocale(), LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, writeLocaleCookie() (+4 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "business-reaction.ts"
Cohesion: 0.21
Nodes (10): findOrCreateConversation(), POST(), SendSupabase, t, CONTACT, conversationInserts, messageInserts, postContactTemplate() (+2 more)

### Community 122 - "logs/page.tsx"
Cohesion: 0.14
Nodes (16): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FALLBACK_STEP_LABELS, FALLBACK_TRIGGER_HINTS, FALLBACK_TRIGGER_LABELS, formatRelative() (+8 more)

### Community 123 - "Step2SelectAudience"
Cohesion: 0.19
Nodes (12): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, dedupeByPhone(), parseContactCsv() (+4 more)

### Community 124 - "Message"
Cohesion: 0.16
Nodes (14): ConversationItemProps, MediaLightboxProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, UseRealtimeOptions, collectMediaGallery(), galleryIndexOf() (+6 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "next"
Cohesion: 0.07
Nodes (29): nextConfig, SECURITY_HEADERS, withNextIntl, next, bad(), DELETE(), GET(), POST() (+21 more)

### Community 127 - "MessageTemplate"
Cohesion: 0.27
Nodes (11): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+3 more)

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "ref_node_crypto"
Cohesion: 0.46
Nodes (4): parseAppSecrets(), signatureMatches(), verifyMetaWebhookSignature(), verifyTokenMatches()

### Community 130 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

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
Cohesion: 0.14
Nodes (29): engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta(), t (+21 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.25
Nodes (7): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows()

### Community 140 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 141 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 142 - "wa-identity.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "submit/route.ts"
Cohesion: 0.17
Nodes (14): buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow(), t, makeSupabaseMock() (+6 more)

### Community 144 - "business-reaction.ts"
Cohesion: 0.20
Nodes (12): MessageBubbleProps, MessageReactions(), MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction() (+4 more)

### Community 145 - "library.ts"
Cohesion: 0.33
Nodes (7): applyPreset(), previewWelcome(), W, WELCOME_LANGS, WELCOME_MAX, welcomeDefault(), WelcomeLang

### Community 146 - "vitest"
Cohesion: 0.05
Nodes (22): @supabase/supabase-js, vitest, handleContextMenu(), catalogueCardText(), handlePick(), AiConfigRow, ROW, FakeState (+14 more)

### Community 147 - "translate.ts"
Cohesion: 0.15
Nodes (13): ActivityFeedProps, groupInboundMessages(), InboundMessageGroup, InboundMessageRow, BROADCAST_STATUS_KEYS, DB, loadActivity(), ActivityItem (+5 more)

### Community 149 - "sync/route.ts"
Cohesion: 0.13
Nodes (17): extractSampleValues(), MetaButton, MetaTemplate, MetaTemplateComponent, normalizeCategory(), normalizeQualityScore(), parseButtons(), POST() (+9 more)

### Community 150 - "template-components.ts"
Cohesion: 0.22
Nodes (12): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+4 more)

### Community 151 - "Recorder"
Cohesion: 0.25
Nodes (3): opus-recorder, Recorder, RecorderConfig

### Community 152 - "Several WhatsApp Business Accounts on one wacrm deployment"
Cohesion: 0.29
Nodes (6): Checking a multi-WABA deployment, Setup A — many accounts, one Meta App, many WABAs (works out of the box), Setup B — WABAs under different Meta Apps, Setup C — what is not supported: a per-account Meta App ID, Several WhatsApp Business Accounts on one wacrm deployment, What is per account and what is per deployment

### Community 153 - "Running with Docker"
Cohesion: 0.33
Nodes (5): Build-time vs runtime variables, Notes, Plain Docker (no Compose), Quick start, Running with Docker

### Community 154 - "isUniqueViolation"
Cohesion: 0.20
Nodes (8): mocks, isUniqueViolation(), findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script, SendMessageError

### Community 155 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 156 - "dashboard-shell.tsx"
Cohesion: 0.24
Nodes (10): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+2 more)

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

### Community 161 - "transcribe.ts"
Cohesion: 0.42
Nodes (8): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote()

### Community 162 - "translate-request.ts"
Cohesion: 0.11
Nodes (19): POST(), t, GET(), t, GET(), POST(), requireUser(), t (+11 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.17
Nodes (14): buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, UploadAccountMediaResult, downloadMedia(), kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER (+6 more)

### Community 164 - "template-gallery.tsx"
Cohesion: 0.27
Nodes (13): initialIndustry(), PhoneCard(), renderBody(), TemplateGallery(), demoIndustry(), decodeCustomDemoConfig(), industryForBusinessType(), LIBRARY_INDUSTRIES (+5 more)

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "es-context.test.ts"
Cohesion: 0.33
Nodes (4): buildHandoffSummary(), truncate(), Translate, notificationText()

### Community 170 - "contacts.ts"
Cohesion: 0.17
Nodes (18): PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError, ContactInput (+10 more)

### Community 171 - "tags/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params

### Community 177 - "inbox/conversations.ts"
Cohesion: 0.24
Nodes (7): ContactFilters, CONVERSATION_SELECT, matchesContactFilters(), normalizeConversation(), normalizeConversations(), RawContact, RawConversation

### Community 178 - "filename.ts"
Cohesion: 0.17
Nodes (19): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+11 more)

### Community 203 - "tag-events.ts"
Cohesion: 0.31
Nodes (7): AutomationContext, getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, AddContactTagAndDispatchInput, AddContactTagResult, base, mocks

### Community 204 - "create.test.ts"
Cohesion: 0.20
Nodes (7): localIsoDate(), ACCOUNT, BASE, NOW, Recorded, SendMessageError, sendMock

### Community 205 - "flow-canvas.tsx"
Cohesion: 0.10
Nodes (32): ADD_NODE_TYPES, FlowCanvas(), FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeData, slotColor(), groupNodeTypesByCategory() (+24 more)

### Community 206 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

### Community 207 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 208 - "knowledge.ts"
Cohesion: 0.19
Nodes (9): chunkText(), aiRequestTimeoutMs(), EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, EmbeddingResponse, embedTexts(), t, toVectorLiteral() (+1 more)

### Community 209 - "addContactTag"
Cohesion: 0.39
Nodes (7): handleBulkTag(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag(), mutateContactTag()

### Community 211 - "template-message-view.ts"
Cohesion: 0.29
Nodes (8): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), templateNamesInMessages(), IMAGE_TEMPLATE

### Community 214 - "CustomFieldsPanel"
Cohesion: 0.38
Nodes (5): CustomFieldsPanel(), handleCreate(), handleRename(), isDuplicate(), FieldRow()

### Community 215 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 216 - "pipeline-board.tsx"
Cohesion: 0.38
Nodes (3): DraggableDealCard(), PipelineBoard(), StageColumn()

### Community 217 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 218 - "words.ts"
Cohesion: 0.52
Nodes (6): amountInWords(), belowHundred(), belowThousand(), integerToIndianWords(), ONES, TENS

### Community 219 - "handleOpenChange"
Cohesion: 0.40
Nodes (5): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection()

### Community 220 - "builder"
Cohesion: 0.47
Nodes (5): makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal()

### Community 222 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-4180`, `RFC-6052`, `RFC-6890` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1614 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `send-message.ts`, `openai-compatible.ts`, `checkRateLimit`, `@supabase/supabase-js`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `create.ts`, `meta-api.ts`, `vision.ts`, `auto-reply.ts`, `webhook/route.ts`, `ContactsPage`, `messages.test.ts`, `messages.test.ts`, `phone-utils.ts`, `broadcast-core.ts`, `flows/engine.ts`, `deliver.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `requireApiKey`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `overview.ts`, `resolve-import-tags.ts`, `inbox-filters.ts`, `custom-business.ts`, `wa-identity.ts`, `template-validators.ts`, `peek-result.ts`, `lead-source.ts`, `automations/new/page.tsx`, `webhook/route.test.ts`, `builder-tree.test.ts`, `message-bubble.tsx`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `toErrorResponse`, `interactive.ts`, `flow-editor-state.tsx`, `template-webhook.ts`, `requireRole`, `package.json`, `broadcast-status.ts`, `defaults.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `useAuth`, `money-tools-dialogs.tsx`, `usage/route.ts`, `flows/cron/route.ts`, `events.ts`, `callback.ts`, `message-thread.tsx`, `whatsapp-health-chip.tsx`, `broadcasts/[id]/page.tsx`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `sidebar.tsx`, `flows/[id]/route.test.ts`, `ai/types.ts`, `knowledge/[id]/route.ts`, `dropdown-menu.tsx`, `business-reaction.ts`, `Step2SelectAudience`, `Message`, `next`, `MessageTemplate`, `ref_node_crypto`, `custom-value-writes.ts`, `roles.ts`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `dispatch.test.ts`, `safety.ts`, `stage-sync.ts`, `wa-identity.ts`, `submit/route.ts`, `business-reaction.ts`, `library.ts`, `translate.ts`, `contacts/route.test.ts`, `sync/route.ts`, `template-components.ts`, `isUniqueViolation`, `error-screen.tsx`, `transcribe.ts`, `upload-media.ts`, `template-gallery.tsx`, `es-context.test.ts`, `contacts.ts`, `tags/route.ts`, `inbox/conversations.ts`, `filename.ts`, `tag-events.ts`, `create.test.ts`, `flow-canvas.tsx`, `contactSearchFilter`, `meta-send.test.ts`, `knowledge.ts`, `template-message-view.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-4180` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.04155844155844156 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `broadcasts/new/page.tsx`, `checkRateLimit`, `@supabase/supabase-js`, `createClient`, `types/index.ts`, `whatsapp/config/route.ts`, `automation-builder.tsx`, `submit/route.ts`, `auto-reply.ts`, `webhook/route.ts`, `sync/route.ts`, `cn`, `messages.test.ts`, `isUniqueViolation`, `broadcasts/[id]/page.tsx`, `dashboard-shell.tsx`, `db.ts`, `broadcast-core.ts`, `mode.ts`, `translate-request.ts`, `whatsapp/route.ts`, `api-context.ts`, `button.tsx`, `use-theme.tsx`, `requireApiKey`, `tags/route.ts`, `contacts/page.tsx`, `browser-notify.ts`, `dependencies`, `broadcasts/page.tsx`, `automations/new/page.tsx`, `toErrorResponse`, `flow-editor-state.tsx`, `requireRole`, `package.json`, `useAuth`, `money-tools-dialogs.tsx`, `usage/route.ts`, `flows/cron/route.ts`, `message-thread.tsx`, `whatsapp-health-chip.tsx`, `invitations/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `billing/page.tsx`, `knowledge/[id]/route.ts`, `dropdown-menu.tsx`, `locales.ts`, `business-reaction.ts`, `logs/page.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `broadcasts/new/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10822510822510822 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `vitest` to `send-message.ts`, `checkRateLimit`, `@supabase/supabase-js`, `createClient`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-status.ts`, `create.ts`, `submit/route.ts`, `business-reaction.ts`, `auto-reply.ts`, `translate.ts`, `webhook/route.ts`, `isUniqueViolation`, `phone-utils.ts`, `supabase-adapter.ts`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `contacts.ts`, `message-status-sync.ts`, `overview.ts`, `dependencies`, `resolve-import-tags.ts`, `toErrorResponse`, `tag-events.ts`, `create.test.ts`, `template-webhook.ts`, `knowledge.ts`, `package.json`, `defaults.ts`, `useAuth`, `flows/cron/route.ts`, `callback.ts`, `broadcasts/[id]/page.tsx`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`, `ai/types.ts`, `Message`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07446808510638298 - nodes in this community are weakly interconnected._
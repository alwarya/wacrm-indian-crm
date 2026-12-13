# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 763 files · ~594,756 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 11, .example 3, .ttf 2)

## Summary
- 4844 nodes · 14807 edges · 225 communities (178 shown, 47 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91597780`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- createClient
- send-message.ts
- ai/types.ts
- checkRateLimit
- @supabase/supabase-js
- invoice-settings.tsx
- types/index.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- node-config-form.tsx
- automation-builder.tsx
- broadcast-status.ts
- create.ts
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- decrypt
- auto-reply.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- ContactsPage
- messages.test.ts
- cn
- messages.test.ts
- broadcasts/[id]/page.tsx
- contacts.ts
- Endpoints
- db.ts
- broadcast-core.ts
- mode.ts
- flows/types.ts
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
- flows/engine.ts
- dependencies
- resolve-import-tags.ts
- inbox-filters.ts
- MessageTemplate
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
- quick-replies/[id]/route.ts
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- header-status-pills.tsx
- package.json
- broadcast-status.ts
- presence.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- useAuth
- lucide-react
- usage/route.ts
- flows/cron/route.ts
- events.ts
- callback.ts
- message-thread.tsx
- health/route.ts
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
- next-intl
- flows/engine.test.ts
- dropdown-menu.tsx
- locales.ts
- WACRM — Real WhatsApp Go-Live Checklist
- business-reaction.ts
- runs/page.tsx
- Step2SelectAudience
- browser-notifications-card.tsx
- Product
- next.config.ts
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
- page-bounds.ts
- business-reaction.ts
- library.ts
- account.test.ts
- activity-grouping.ts
- contacts/route.test.ts
- decrypt
- template-components.ts
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- contact-picker.ts
- contact_links
- dashboard-shell.tsx
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- transcribe.ts
- next
- upload-media.ts
- context-menu.ts
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- translate.ts
- contacts.ts
- download.ts
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- run-integrity.test.ts
- filename.ts
- postcss.config.mjs
- vercel.json
- broadcast-status.ts
- reply-target.ts
- flow-canvas.tsx
- proxy-response-headers.ts
- meta-send.test.ts
- chunkText
- addContactTag
- template-message-view.ts
- TemplateManager
- notifications
- @dnd-kit/utilities
- eslint.config.mjs
- pdf-lib
- handleOpenChange
- tw-animate-css@^1.4.0
- clsx
- linkifyjs@^4.4.0
- @xyflow/react
- message_templates_account_name_language_key

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 185 edges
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
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `ContactSidebarProps` --references--> `Contact`  [EXTRACTED]
  src/components/inbox/contact-sidebar.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (225 total, 47 thin omitted)

### Community 0 - "Button"
Cohesion: 0.06
Nodes (85): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER, INDIAN_DEFAULT_STAGES (+77 more)

### Community 1 - "createClient"
Cohesion: 0.05
Nodes (53): handleDemoLaunch(), AutomationLogsPage(), load(), StatusBadge(), StepRow(), BillingPage(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage() (+45 more)

### Community 2 - "send-message.ts"
Cohesion: 0.10
Nodes (21): MessageComposerProps, InteractiveBuilderProps, SendInteractiveArgs, InteractiveMessagePayload, MEDIA_KINDS, SendMessageParams, SendMessageResult, applyPendingMessageStatuses (+13 more)

### Community 3 - "ai/types.ts"
Cohesion: 0.07
Nodes (59): bad(), DELETE(), GET(), POST(), t, POST(), t, h (+51 more)

### Community 4 - "checkRateLimit"
Cohesion: 0.09
Nodes (41): RFC-6585, DELETE(), t, DELETE(), t, DELETE(), PATCH(), rpcErrorToResponse() (+33 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.12
Nodes (25): GET(), POST(), t, BuilderStepInput, BuilderStepNode, DbStep, flattenSteps(), walk() (+17 more)

### Community 6 - "invoice-settings.tsx"
Cohesion: 0.09
Nodes (24): blankRow(), formatPhone(), InvoiceDialog(), InvoiceDialogContact, Row, Seller, toLine(), TotalRow() (+16 more)

### Community 7 - "types/index.ts"
Cohesion: 0.10
Nodes (46): GET(), POST(), supabaseAdmin(), appendResults(), AwaitingReplyInput, claimPendingExecution(), evaluateCondition(), ExecuteArgs (+38 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.07
Nodes (41): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+33 more)

### Community 10 - "node-config-form.tsx"
Cohesion: 0.10
Nodes (35): ConditionEditor(), isMediaHeaderType(), isValidHttpUrl(), Step3Personalize(), EntryPicker(), KeywordsInput(), NodeConfigWithAdvanced(), TriggerPanel() (+27 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.06
Nodes (56): EditAutomationPage(), load(), ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), addStepAt(), save() (+48 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.20
Nodes (13): allowedPredecessors(), isRecipientStatus(), applyBroadcastRecipientStatus(), BROADCAST_REPLY_WINDOW_MS, failureMessage(), flagBroadcastReply(), isReplyAttributable(), LatestBroadcastRecipient (+5 more)

### Community 13 - "create.ts"
Cohesion: 0.05
Nodes (58): AccountRow, clip(), createInvoice(), CreateInvoiceInput, CreateInvoiceResult, INVOICE_BUCKET, localIsoDate(), ACCOUNT (+50 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.05
Nodes (50): attempt(), attempt(), DeleteMessageTemplateArgs, DownloadMediaArgs, EditMessageTemplateArgs, EditMessageTemplateResult, GetMediaUrlArgs, GetSubscribedAppsArgs (+42 more)

### Community 16 - "vision.ts"
Cohesion: 0.28
Nodes (12): describeInboundImage(), ChatResponse, DESCRIBE_IMAGE_PROMPT, describeImage(), MAX_VISION_IMAGE_BYTES, stripThinking(), SUPPORTED_IMAGE_TYPES, supportedImageType() (+4 more)

### Community 17 - "decrypt"
Cohesion: 0.12
Nodes (16): DELETE(), EDITABLE_STATUSES, isDryRun(), PATCH(), t, makeSupabaseMock(), builder(), meta (+8 more)

### Community 18 - "auto-reply.ts"
Cohesion: 0.06
Nodes (46): @supabase/supabase-js, POST(), t, POST(), t, AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply() (+38 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.12
Nodes (26): contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny(), GET() (+18 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.11
Nodes (37): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+29 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "cn"
Cohesion: 0.05
Nodes (71): @base-ui/react, react, InvitePage(), referralCode(), AiPlayground(), handleKeyDown(), send(), Turn (+63 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.08
Nodes (17): vitest, catalogueCardText(), handlePick(), icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles() (+9 more)

### Community 26 - "broadcasts/[id]/page.tsx"
Cohesion: 0.14
Nodes (20): RFC-4180, BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep, RECIPIENT_STATUSES (+12 more)

### Community 27 - "contacts.ts"
Cohesion: 0.12
Nodes (27): BroadcastResult, NewRecipient, POST(), t, checkDuplicate(), handleImport(), dedupeByPhone(), ExistingContact (+19 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.12
Nodes (32): DELETE(), dynamic, GET(), POST(), POST(), GET(), DEMO_AI_COOKIE, hydrateDemoAiConfig() (+24 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (30): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, CreateBroadcastParams, CreatedBroadcastPlan (+22 more)

### Community 31 - "mode.ts"
Cohesion: 0.17
Nodes (17): POST(), supabaseAdmin(), record(), CustomDemoBusinessConfig, DEMO_BANNER_TEXT, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME, DEMO_OWNER_ID (+9 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "deliver.ts"
Cohesion: 0.09
Nodes (23): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+15 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.14
Nodes (16): applyDemoStatusUpdates(), extractInboundMessages(), maxDuration, h, stopBody, POST(), recordActivity(), createDemoServerClient() (+8 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.16
Nodes (16): AutomationContext, getTagChainDepth(), MAX_TAG_CHAIN_DEPTH, addContactTagAndDispatch(), AddContactTagAndDispatchInput, AddContactTagResult, base, mocks (+8 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (23): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+15 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "button.tsx"
Cohesion: 0.04
Nodes (129): ForgotPasswordPage(), LoginPage(), LoginPageInner(), ResetPasswordPage(), Status, SignupPage(), SignupPageInner(), AgentsPage() (+121 more)

### Community 39 - "conversations"
Cohesion: 0.08
Nodes (31): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+23 more)

### Community 40 - "broadcasts"
Cohesion: 0.13
Nodes (19): broadcast_recipients, broadcasts, idx_broadcast_recipients_broadcast, broadcast_recipients_aggregate, idx_broadcast_recipients_broadcast_status, idx_broadcast_recipients_wamid, public.broadcast_recipient_aggregate_trigger(), public.recompute_broadcast_counts() (+11 more)

### Community 41 - "use-theme.tsx"
Cohesion: 0.12
Nodes (29): devanagari, inter, metadata, RootLayout(), viewport, AppearancePanel(), ModeCard(), noopSubscribe() (+21 more)

### Community 42 - "requireApiKey"
Cohesion: 0.18
Nodes (25): GET(), GET(), GET(), GET(), params, GET(), POST(), mocks (+17 more)

### Community 43 - "contacts/page.tsx"
Cohesion: 0.05
Nodes (55): @dnd-kit/core, ContactWithTags, PAGE_SIZE_OPTIONS, ContactDetailView(), copyPhone(), saveDetails(), ContactDetailViewProps, ContactFormProps (+47 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.17
Nodes (21): serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_STORAGE_KEY, buildNotificationContent(), conversationHref(), DEDUPE_WINDOW_MS (+13 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.11
Nodes (27): GET(), GET(), fakeSupabase(), mocks, ConversationItemProps, ApiConversation, ApiMessage, serializeConversation() (+19 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.11
Nodes (25): BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual(), HasScrollProps (+17 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 50 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0, lucide-react@^1.70.0 (+20 more)

### Community 51 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 52 - "inbox-filters.ts"
Cohesion: 0.26
Nodes (12): ConversationListProps, applyInboxFilter(), byOldestInbound(), INBOX_FILTERS, InboxFilter, isAfterBusinessHoursIst(), isAwaitingReply(), isMissedLead() (+4 more)

### Community 53 - "MessageTemplate"
Cohesion: 0.16
Nodes (14): Step1Props, Step3Props, TemplatePickerProps, TemplateFormData, SendTemplateMessageArgs, baseLanguage(), renderTemplateBody(), ResolvedTemplate (+6 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.14
Nodes (25): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+17 more)

### Community 55 - "wa-identity.ts"
Cohesion: 0.22
Nodes (12): cleanBsuid(), cleanUsername(), hasUsableIdentity(), identityDisplayName(), isBusinessScopedUserId(), resolveInboundIdentity(), LEGACY_CONTACT, USERNAME_ONLY_CONTACT (+4 more)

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
Nodes (10): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), FESTIVE_TEMPLATES (+2 more)

### Community 61 - "automations/new/page.tsx"
Cohesion: 0.14
Nodes (24): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+16 more)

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
Cohesion: 0.15
Nodes (16): deleteStepAt(), moveStepAt(), updateStep(), StepListProps, atPath(), childPath(), mapAtPath(), moveAt() (+8 more)

### Community 66 - "message-bubble.tsx"
Cohesion: 0.17
Nodes (22): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+14 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.13
Nodes (20): BroadcastApiResult, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted, fetchCustomValueIndex(), heldLeaseOrThrow(), resolveVariables() (+12 more)

### Community 68 - "download.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.12
Nodes (13): STALLED_CLAIM_MS, branchThenRoot(), builder(), Filter, h, matches(), reply(), resolve() (+5 more)

### Community 70 - "types/index.ts"
Cohesion: 0.07
Nodes (37): DraftState, fail(), InteractiveButton, InteractiveButtonsPayload, InteractiveListPayload, InteractiveListRow, InteractiveListSection, InteractiveValidation (+29 more)

### Community 72 - "toErrorResponse"
Cohesion: 0.07
Nodes (54): GET(), POST(), t, GET(), PATCH(), t, DELETE(), GET() (+46 more)

### Community 73 - "quick-replies/[id]/route.ts"
Cohesion: 0.18
Nodes (13): DELETE(), notFound(), PATCH(), t, h, QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch() (+5 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.10
Nodes (37): FlowEditorPage(), FlowBuilder(), FlowCanvas(), NodeData, FlowEditorShell(), LEGEND_TYPES, Props, SegButton() (+29 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (17): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+9 more)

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

### Community 80 - "header-status-pills.tsx"
Cohesion: 0.22
Nodes (10): BADGE, DOT, HeaderStatusPills(), Pill(), QUALITY_TONE, Tone, useTotalUnread(), applyUnreadChange() (+2 more)

### Community 81 - "package.json"
Cohesion: 0.09
Nodes (22): author, bugs, url, @dagrejs/dagre@^3.1.3, qrcode@^1.5.4, react-dom@19.2.4, description, engines (+14 more)

### Community 82 - "broadcast-status.ts"
Cohesion: 0.23
Nodes (11): broadcastStatusConfig, getBroadcastStatus(), getRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER, recipientStatusConfig (+3 more)

### Community 83 - "presence.ts"
Cohesion: 0.29
Nodes (8): formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel(), StoredPresence, summarize(), NOW

### Community 84 - "account-status-cache.test.ts"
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

### Community 89 - "useAuth"
Cohesion: 0.09
Nodes (32): RolePage(), RequireRole(), DeltaBadge(), KpiTile(), TONE_CLASS, computeStageProbability(), Metric(), PipelineAnalytics() (+24 more)

### Community 90 - "lucide-react"
Cohesion: 0.05
Nodes (63): lucide-react, sonner, TYPE_ICON, ProjectsPage(), InviteRole, ROLES, STEPS, LockedFeatureCard() (+55 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 93 - "events.ts"
Cohesion: 0.52
Nodes (5): isWebhookEvent(), normalizeEvents(), WEBHOOK_EVENT_DESCRIPTIONS, WEBHOOK_EVENTS, WebhookEvent

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.11
Nodes (29): InboxPage(), InboxPageInner(), MediaLightboxProps, MessageActionsProps, MessageThreadProps, RealtimeEvent, useRealtime(), UseRealtimeOptions (+21 more)

### Community 96 - "health/route.ts"
Cohesion: 0.25
Nodes (10): CACHE_HEADERS, EMPTY, GET(), reply(), getPhoneNumberHealth, getPhoneNumberHealth(), MessagingLimit, parseMessagingLimit() (+2 more)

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
Cohesion: 0.25
Nodes (14): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, clampExpiryDays(), DEFAULT_INVITE_EXPIRY_DAYS (+6 more)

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
Cohesion: 0.27
Nodes (9): bottomNavItems, NavItem, navItems, NavList(), Sidebar(), SidebarProps, read(), subscribe() (+1 more)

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
Cohesion: 0.27
Nodes (14): AudienceType, countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds(), fetchExcludedIds() (+6 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.31
Nodes (8): TABS, TERM_MONTHS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan, PlanId, PLANS

### Community 116 - "next-intl"
Cohesion: 0.07
Nodes (35): next-intl, describeTrigger(), EmptyState(), FlowCard(), FlowRow, FlowsPage(), STATUS_COLORS, STATUS_LABELS() (+27 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.13
Nodes (32): AutomationCard(), AddButton(), AddNodeButton(), CanvasAddNodeButton(), ContactSidebar(), toggleBlock(), ContactSidebarProps, ConversationItem() (+24 more)

### Community 119 - "locales.ts"
Cohesion: 0.26
Nodes (9): choose(), AppLocale, LOCALE_COOKIE, LOCALE_LABELS, SUPPORTED_LOCALES, SWITCHER_LOCALES, writeLocaleCookie(), mergeMessages() (+1 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "business-reaction.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "runs/page.tsx"
Cohesion: 0.27
Nodes (8): EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META, summarizePayload()

### Community 123 - "Step2SelectAudience"
Cohesion: 0.11
Nodes (16): Step2SelectAudience(), fetchFields(), fetchStages(), fetchTags(), handleCsvChange(), handleFileChange(), countOptedOutContacts(), BroadcastCsvContact (+8 more)

### Community 124 - "browser-notifications-card.tsx"
Cohesion: 0.29
Nodes (8): BrowserNotificationsCard(), onToggle(), serverPermission(), subscribePermission(), BROWSER_NOTIFY_CHANGE_EVENT, BrowserNotifyPermission, getNotificationPermission(), writeBrowserNotifyPref()

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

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
Cohesion: 0.19
Nodes (19): RequireRoleProps, Member, AuthContextValue, AuthProvider(), Profile, sleep(), CanAction, AccountContext (+11 more)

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
Nodes (30): engineSendInteractive(), SendInput, SendTemplateArgs, SendTextArgs, sendViaMeta(), t, isDemoClient(), supabaseAdmin() (+22 more)

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 141 - "stage-sync.ts"
Cohesion: 0.39
Nodes (5): handleSave(), buildStageUpdateRows(), reconcileStages(), sortByPosition(), StageLike

### Community 142 - "wa-identity.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "page-bounds.ts"
Cohesion: 0.67
Nodes (4): lastPageIndex(), pageAfterRangeError(), pageAfterShrink(), RangeErrorLike

### Community 144 - "business-reaction.ts"
Cohesion: 0.21
Nodes (11): MessageBubbleProps, MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW (+3 more)

### Community 145 - "library.ts"
Cohesion: 0.24
Nodes (10): applyPreset(), LIBRARY_INDUSTRIES, libraryFor(), LibraryIndustry, TEMPLATE_LIBRARY, W, WELCOME_LANGS, WELCOME_MAX (+2 more)

### Community 146 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

### Community 147 - "activity-grouping.ts"
Cohesion: 0.50
Nodes (3): groupInboundMessages(), InboundMessageGroup, InboundMessageRow

### Community 149 - "decrypt"
Cohesion: 0.06
Nodes (37): GET(), t, buildTemplateRow(), ExistingTemplate, findExistingTemplate(), isUnsubmittedDraft(), POST(), saveTemplateRow() (+29 more)

### Community 150 - "template-components.ts"
Cohesion: 0.21
Nodes (13): buildBodyComponent(), buildButtonPayload(), buildButtonsComponent(), buildFooterComponent(), buildHeaderComponent(), buildMetaTemplatePayload(), CATEGORY_TO_META, MetaButtonPayload (+5 more)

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

### Community 156 - "dashboard-shell.tsx"
Cohesion: 0.21
Nodes (11): DashboardShell(), DashboardShellInner(), DashboardLayout(), metadata, BrandingSync(), CRUMBS, PageHeaderBar(), BrowserNotificationsListener() (+3 more)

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
Cohesion: 0.38
Nodes (9): audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs(), transcribeInboundVoiceNote() (+1 more)

### Community 162 - "next"
Cohesion: 0.05
Nodes (47): next, GET(), ProfileRow, t, POST(), t, DELETE(), GET() (+39 more)

### Community 163 - "upload-media.ts"
Cohesion: 0.14
Nodes (18): handleLogoUpload(), handleHeaderMediaFile(), buildMediaPath(), MEDIA_MAX_BYTES, MEDIA_MAX_BYTES_BY_KIND, t, uploadAccountMedia(), UploadAccountMediaResult (+10 more)

### Community 164 - "context-menu.ts"
Cohesion: 0.50
Nodes (3): handleContextMenu(), ContextMenuOrigin, shouldOpenTouchToolbar()

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "translate.ts"
Cohesion: 0.13
Nodes (15): date-fns, dateLocales, themeState, buildHandoffSummary(), truncate(), Catalogue, getT(), loadCatalogue() (+7 more)

### Community 170 - "contacts.ts"
Cohesion: 0.13
Nodes (26): maxDuration, POST(), PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT (+18 more)

### Community 171 - "download.ts"
Cohesion: 0.80
Nodes (4): clickAnchor(), downloadMediaMessage(), openInNewTab(), t

### Community 177 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 178 - "filename.ts"
Cohesion: 0.38
Nodes (10): basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp(), hasExtension(), mediaFilename(), MediaFilenameInput, preferKnownMime() (+2 more)

### Community 203 - "broadcast-status.ts"
Cohesion: 0.13
Nodes (16): AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig(), Accordion() (+8 more)

### Community 204 - "reply-target.ts"
Cohesion: 0.50
Nodes (3): parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN

### Community 205 - "flow-canvas.tsx"
Cohesion: 0.13
Nodes (23): NodeCard(), ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, slotColor(), nodeColors(), NodeIconChip() (+15 more)

### Community 206 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 207 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 209 - "addContactTag"
Cohesion: 0.39
Nodes (7): handleBulkTag(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag(), mutateContactTag()

### Community 211 - "template-message-view.ts"
Cohesion: 0.31
Nodes (7): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateMessageView(), IMAGE_TEMPLATE

### Community 214 - "TemplateManager"
Cohesion: 0.15
Nodes (10): TemplatesPage(), emptyButton(), TemplateManager(), addButton(), buildSubmitPayload(), changeButtonType(), fetchTemplates(), handleDemoStatusChange() (+2 more)

### Community 215 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 217 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.8, eslint, eslint-config-next

### Community 219 - "handleOpenChange"
Cohesion: 0.40
Nodes (5): collectVariableSlots(), confirm(), handleOpenChange(), pickTemplate(), resetSelection()

## Knowledge Gaps
- **7 isolated node(s):** `RFC-1918`, `PATH`, `RFC-6052`, `RFC-6890`, `RFC-1918` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1611 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `messages.test.ts` to `send-message.ts`, `ai/types.ts`, `checkRateLimit`, `@supabase/supabase-js`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `create.ts`, `meta-api.ts`, `vision.ts`, `decrypt`, `auto-reply.ts`, `webhook/route.ts`, `messages.test.ts`, `contacts.ts`, `broadcast-core.ts`, `deliver.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `button.tsx`, `requireApiKey`, `contacts/page.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `resolve-import-tags.ts`, `inbox-filters.ts`, `MessageTemplate`, `custom-business.ts`, `wa-identity.ts`, `template-validators.ts`, `peek-result.ts`, `lead-source.ts`, `automations/new/page.tsx`, `webhook/route.test.ts`, `builder-tree.test.ts`, `message-bubble.tsx`, `use-broadcast-sending.ts`, `download.ts`, `automations/engine.test.ts`, `types/index.ts`, `toErrorResponse`, `quick-replies/[id]/route.ts`, `flow-editor-state.tsx`, `template-webhook.ts`, `header-status-pills.tsx`, `package.json`, `broadcast-status.ts`, `presence.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `lucide-react`, `usage/route.ts`, `flows/cron/route.ts`, `events.ts`, `callback.ts`, `message-thread.tsx`, `health/route.ts`, `broadcasts/[id]/page.tsx`, `invitations/route.ts`, `broadcast-audience.test.ts`, `paged-query.ts`, `flows/[id]/route.test.ts`, `flows/engine.test.ts`, `dropdown-menu.tsx`, `business-reaction.ts`, `Step2SelectAudience`, `next.config.ts`, `MessageTemplate`, `ref_node_crypto`, `custom-value-writes.ts`, `roles.ts`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `dispatch.test.ts`, `safety.ts`, `stage-sync.ts`, `wa-identity.ts`, `page-bounds.ts`, `business-reaction.ts`, `library.ts`, `account.test.ts`, `activity-grouping.ts`, `contacts/route.test.ts`, `decrypt`, `template-components.ts`, `contact-picker.ts`, `error-screen.tsx`, `transcribe.ts`, `next`, `upload-media.ts`, `context-menu.ts`, `translate.ts`, `contacts.ts`, `run-integrity.test.ts`, `filename.ts`, `reply-target.ts`, `flow-canvas.tsx`, `proxy-response-headers.ts`, `meta-send.test.ts`, `chunkText`, `template-message-view.ts`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **What connects `RFC-1918`, `PATH`, `RFC-6052` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05676190476190476 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Button`, `createClient`, `ai/types.ts`, `checkRateLimit`, `@supabase/supabase-js`, `invoice-settings.tsx`, `types/index.ts`, `whatsapp/config/route.ts`, `automation-builder.tsx`, `decrypt`, `auto-reply.ts`, `webhook/route.ts`, `decrypt`, `cn`, `messages.test.ts`, `broadcasts/[id]/page.tsx`, `contacts.ts`, `dashboard-shell.tsx`, `db.ts`, `broadcast-core.ts`, `mode.ts`, `whatsapp/route.ts`, `api-context.ts`, `button.tsx`, `use-theme.tsx`, `contacts.ts`, `requireApiKey`, `contacts/page.tsx`, `browser-notify.ts`, `dependencies`, `broadcasts/page.tsx`, `automations/new/page.tsx`, `toErrorResponse`, `quick-replies/[id]/route.ts`, `flow-editor-state.tsx`, `header-status-pills.tsx`, `package.json`, `lucide-react`, `usage/route.ts`, `flows/cron/route.ts`, `message-thread.tsx`, `health/route.ts`, `invitations/route.ts`, `integrations/page.tsx`, `sidebar.tsx`, `billing/page.tsx`, `next-intl`, `dropdown-menu.tsx`, `locales.ts`, `runs/page.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `createClient` be split into smaller, more focused modules?**
  _Cohesion score 0.05109126984126984 - nodes in this community are weakly interconnected._
- **Why does `@supabase/supabase-js` connect `auto-reply.ts` to `send-message.ts`, `ai/types.ts`, `checkRateLimit`, `whatsapp/config/route.ts`, `flows/meta-send.ts`, `broadcast-status.ts`, `create.ts`, `business-reaction.ts`, `webhook/route.ts`, `decrypt`, `contacts.ts`, `supabase-adapter.ts`, `mode.ts`, `broadcast-core.ts`, `deliver.ts`, `next`, `whatsapp/route.ts`, `api-context.ts`, `tags/route.ts`, `button.tsx`, `contacts.ts`, `message-status-sync.ts`, `dependencies`, `resolve-import-tags.ts`, `MessageTemplate`, `template-webhook.ts`, `package.json`, `useAuth`, `lucide-react`, `flows/cron/route.ts`, `callback.ts`, `message-thread.tsx`, `broadcasts/[id]/page.tsx`, `broadcast-audience.test.ts`, `paged-query.ts`, `broadcast-audience.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `send-message.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10256410256410256 - nodes in this community are weakly interconnected._
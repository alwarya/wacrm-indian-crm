# Graph Report - wacrm-indian-crm  (2026-12-13)

## Corpus Check
- 746 files · ~575,758 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 11, .example 3, .toml 1)

## Summary
- 4685 nodes · 14268 edges · 211 communities (169 shown, 42 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51fe7a92`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- auto-reply.ts
- quick-replies-manager.tsx
- auto-reply.ts
- toErrorResponse
- @supabase/supabase-js
- cn
- overview.ts
- mcp-server/package.json
- whatsapp/config/route.ts
- flow-builder.tsx
- automation-builder.tsx
- broadcast-status.ts
- (auth)/layout.tsx
- encoderWorker.min.js
- meta-api.ts
- vision.ts
- builder
- blob-cache.ts
- Changelog
- webhook/route.ts
- public.redeem_invitation
- message-composer.tsx
- messages.test.ts
- types/index.ts
- messages.test.ts
- members-tab.tsx
- phone-utils.ts
- Endpoints
- db.ts
- broadcast-core.ts
- server-mode.ts
- flows/types.ts
- ssrf.ts
- whatsapp/route.ts
- tags/route.ts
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
- flows/engine.ts
- dependencies
- automations/new/page.tsx
- conversation-list.tsx
- flows/page.tsx
- custom-business.ts
- filename.ts
- library.ts
- env
- peek-result.ts
- lead-source.ts
- wa-identity.ts
- template-send-builder.ts
- isUniqueViolation
- profiles
- webhook/route.test.ts
- builder-tree.test.ts
- Step2SelectAudience
- use-broadcast-sending.ts
- message-bubble.tsx
- automations/engine.test.ts
- interactive-builder.tsx
- DemoQueryBuilder
- knowledge/[id]/route.ts
- business-reaction.ts
- flow-editor-state.tsx
- template-webhook.ts
- 017_account_sharing.sql
- components.json
- app
- updates
- presence.ts
- package.json
- flows/cron/route.ts
- submit/route.ts
- account-status-cache.test.ts
- steps
- compilerOptions
- flows/validate.ts
- devDependencies
- runs/page.tsx
- settings/page.tsx
- usage/route.ts
- flow-editor-shell.tsx
- webhooks/route.ts
- callback.ts
- message-thread.tsx
- react
- template-validators.ts
- public.dashboard_overview
- Common causes and what wacrm shows
- invitations/route.ts
- DealForm
- step3-personalize.tsx
- paged-query.ts
- flow_runs
- ai_knowledge_chunks
- attributes
- compilerOptions
- kpi-tile.tsx
- automation_pending_executions
- Using this template
- attributes
- broadcast-audience.ts
- overrides
- flows/[id]/route.test.ts
- billing/page.tsx
- proxy-response-headers.ts
- flows/engine.test.ts
- contact-sidebar.tsx
- template-components.ts
- WACRM — Real WhatsApp Go-Live Checklist
- send/route.test.ts
- automations/validate.ts
- resolve-import-tags.ts
- createClient
- Product
- patch.ts
- run-integrity.test.ts
- WACRM — WhatsApp Business CRM for Indian SMBs
- template-message-view.ts
- Message
- dashboard-shell.tsx
- 10-Minute Hinglish Demo Script — "Sharma Boutique, Nagpur"
- Auth emails: confirmation and password-reset links
- server.json
- scripts
- template-header-handle.test.ts
- use-unread-notifications.ts
- meta-send.test.ts
- dispatch.test.ts
- safety.ts
- pipeline-settings.tsx
- scopes.ts
- addContactTag
- CustomFieldsPanel
- activity-grouping.ts
- notifications
- builder
- SendListForm
- builder
- contactSearchFilter
- Recorder
- Several WhatsApp Business Accounts on one wacrm deployment
- Running with Docker
- join/layout.tsx
- contact_links
- useAuth
- error-screen.tsx
- supabase-adapter.ts
- 065_referrals.sql
- pull_request_template.md
- icon.tsx
- next.config.ts
- mirror-inbound-media.ts
- reply-target.ts
- Code of Conduct
- 029_ai_reply.sql
- graphify-session-start.sh
- glama.json
- pt-context.test.tsx
- contacts.ts
- decrypt
- AGENTS.md
- CLAUDE.md
- .claude/CLAUDE.md
- CONTEXT.md
- postcss.config.mjs
- vercel.json
- whatsapp-config.tsx
- flow-canvas.tsx
- contacts/page.tsx
- custom-value-writes.ts
- TemplateManager
- account.test.ts
- template-manager.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 242 edges
2. `vitest` - 179 edges
3. `Button()` - 150 edges
4. `react` - 145 edges
5. `createClient()` - 142 edges
6. `next-intl` - 137 edges
7. `lucide-react` - 128 edges
8. `next` - 126 edges
9. `useAuth()` - 108 edges
10. `Input()` - 104 edges

## Surprising Connections (you probably didn't know these)
- `Fixed` --references--> `useAuth()`  [INFERRED]
  CHANGELOG.md → src/hooks/use-auth.tsx
- `Changed` --references--> `phonesMatch()`  [INFERRED]
  CHANGELOG.md → src/lib/whatsapp/phone-utils.ts
- `7. Data & Copy Rules for India` --references--> `getT()`  [INFERRED]
  .claude/skills/wacrm-design/SKILL.md → src/lib/i18n/translate.ts
- `Flows — branching chatbot conversations` --references--> `dispatchInboundToFlows()`  [INFERRED]
  CHANGELOG.md → src/lib/flows/engine.ts
- `handleHeaderMediaFile()` --calls--> `uploadAccountMedia()`  [EXTRACTED]
  src/components/settings/template-manager.tsx → src/lib/storage/upload-media.ts

## Import Cycles
- None detected.

## Communities (211 total, 42 thin omitted)

### Community 0 - "Button"
Cohesion: 0.06
Nodes (71): AutomationsPage(), confirmDelete(), duplicate(), load(), runAutomationTest(), TEMPLATE_ICON, TEMPLATE_ORDER, INDIAN_DEFAULT_STAGES (+63 more)

### Community 1 - "auto-reply.ts"
Cohesion: 0.07
Nodes (37): POST(), t, POST(), t, AutoReplyStatus, DispatchArgs, dispatchInboundToAiReply(), record() (+29 more)

### Community 2 - "quick-replies-manager.tsx"
Cohesion: 0.08
Nodes (37): buildHinglishSuggestion(), getIstDateAndHour(), MorningCockpit(), MorningCockpitProps, StaffRankEntry, FollowUpStoryItem, resolveFollowUpTargets(), StartMyDayModal() (+29 more)

### Community 3 - "auto-reply.ts"
Cohesion: 0.07
Nodes (54): POST(), t, h, post(), AI_PROVIDER_DEFAULT_MODEL, aiRequestTimeoutMs(), HANDOFF_SENTINEL, MAX_OUTPUT_TOKENS (+46 more)

### Community 4 - "toErrorResponse"
Cohesion: 0.05
Nodes (98): RFC-6585, next, DELETE(), t, GET(), POST(), t, DELETE() (+90 more)

### Community 5 - "@supabase/supabase-js"
Cohesion: 0.07
Nodes (49): @supabase/supabase-js, POST(), t, DELETE(), GET(), PATCH(), t, chain() (+41 more)

### Community 6 - "cn"
Cohesion: 0.08
Nodes (31): @base-ui/react, ActivityFeed(), relativeTime(), MessageActions(), handleContextMenu(), QUICK_EMOJIS, Pill(), SettingsChip() (+23 more)

### Community 7 - "overview.ts"
Cohesion: 0.07
Nodes (51): AttentionRow(), TileBody(), Tone, TONE_CLASS, initialsOf(), NEW_ITEMS, OverviewHeader(), partOfDay() (+43 more)

### Community 8 - "mcp-server/package.json"
Cohesion: 0.05
Nodes (54): author, bin, wacrm-mcp, dependencies, @modelcontextprotocol/sdk@^1.31.0, zod@^3.25.0, description, devDependencies (+46 more)

### Community 9 - "whatsapp/config/route.ts"
Cohesion: 0.08
Nodes (39): DELETE(), GET(), metaFailure(), POST(), resolveAccountId(), supabaseAdmin(), t, configInserts (+31 more)

### Community 10 - "flow-builder.tsx"
Cohesion: 0.12
Nodes (34): ConditionEditor(), EntryPicker(), KeywordsInput(), NodeConfigWithAdvanced(), TriggerPanel(), NextNodeRow(), NodeKeySelect(), TextRow() (+26 more)

### Community 11 - "automation-builder.tsx"
Cohesion: 0.06
Nodes (55): EditAutomationPage(), load(), ADDABLE_STEPS, AgentSelect(), ApiStep, asInteractive(), addStepAt(), save() (+47 more)

### Community 12 - "broadcast-status.ts"
Cohesion: 0.12
Nodes (22): allowedPredecessors(), broadcastStatusConfig, isRecipientStatus(), isValidRecipientTransition(), RECIPIENT_STATUSES, RECIPIENT_STATUSES_THAT_CAN_FAIL, RECIPIENT_SUCCESS_LADDER, recipientStatusConfig (+14 more)

### Community 14 - "encoderWorker.min.js"
Cohesion: 0.06
Nodes (29): abort(), _abort(), abortOnCannotGrowMemory(), addOnInit(), addOnPostRun(), addOnPreRun(), addRunDependency(), assert() (+21 more)

### Community 15 - "meta-api.ts"
Cohesion: 0.04
Nodes (105): BroadcastResult, NewRecipient, POST(), t, engineSendInteractive(), engineSendTemplate(), engineSendText(), SendInput (+97 more)

### Community 16 - "vision.ts"
Cohesion: 0.15
Nodes (23): describeInboundImage(), audioFileName(), MAX_TRANSCRIPTION_BYTES, GROQ, transcribeAudio(), TranscriptionTarget, transcriptionTarget(), transcriptionTimeoutMs() (+15 more)

### Community 18 - "blob-cache.ts"
Cohesion: 0.14
Nodes (17): MediaBlobUrlState, MediaLoadStatus, ResolvedMedia, useMediaBlobUrl(), cache, inFlight, isProxiedMediaUrl(), loadMediaBlob() (+9 more)

### Community 19 - "Changelog"
Cohesion: 0.04
Nodes (46): [0.1.0], [0.1.1] — 2026-05-19, [0.2.0] — 2026-05-22, [0.2.1] — 2026-05-26, [0.2.2] — 2026-05-29, [0.3.0] — 2026-07-01, [0.4.0] — 2026-07-01, [0.5.0] — 2026-07-02 (+38 more)

### Community 20 - "webhook/route.ts"
Cohesion: 0.11
Nodes (28): ExtractedInbound, contactIdentityPatch(), ContactOutcome, ContactRow, findContactByWaUserId(), findOrCreateContact(), findOrCreateConversation(), flagBroadcastReplyIfAny() (+20 more)

### Community 21 - "public.redeem_invitation"
Cohesion: 0.12
Nodes (31): contact_notes, custom_fields, message_templates, pipelines, tags, whatsapp_config, idx_message_templates_meta_template_id, message_templates_user_name_language_key (+23 more)

### Community 22 - "message-composer.tsx"
Cohesion: 0.12
Nodes (18): ComposerMediaKind, formatDuration(), MEDIA_CAPTION_MAX, MediaDraft, MediaDraftPreview(), PICKER_ACCEPT, QUICK_EMOJIS, ReplyDraft (+10 more)

### Community 23 - "messages.test.ts"
Cohesion: 0.15
Nodes (19): Catalogue, IcuParseError, icuSignature(), fail(), parseArgument(), parseMessage(), parseTag(), peek() (+11 more)

### Community 24 - "types/index.ts"
Cohesion: 0.05
Nodes (58): RequireRoleProps, Member, AuthContextValue, Profile, AccountContext, AccountRole, appendResults(), AwaitingReplyInput (+50 more)

### Community 25 - "messages.test.ts"
Cohesion: 0.07
Nodes (17): vitest, icuHostileKeys(), walk(), MESSAGES, SRC, tsxFiles(), migrations, migrationsDir (+9 more)

### Community 26 - "members-tab.tsx"
Cohesion: 0.13
Nodes (13): InviteMemberDialog(), EDITABLE_ROLES, fmtDate(), fmtExpiresIn(), Invitation, MembersTab(), ROLE_META, ChipVariant (+5 more)

### Community 27 - "phone-utils.ts"
Cohesion: 0.24
Nodes (14): saveDetails(), checkDuplicate(), ExistingContact, findExistingContact(), isExactMatch(), normalizeKey(), pickBestPhoneMatch(), isTrunkZeroVariant() (+6 more)

### Community 28 - "Endpoints"
Cohesion: 0.05
Nodes (38): MCP server, Quick start, Safety, What it exposes, Authentication, Creating a key, Delivery payload, Delivery semantics (+30 more)

### Community 29 - "db.ts"
Cohesion: 0.17
Nodes (23): dynamic, GET(), applyFilter(), cloneRow(), computeDemoDashboardOverview(), emitDemoChange(), ensureCustomDemoHydrated(), ensureTable() (+15 more)

### Community 30 - "broadcast-core.ts"
Cohesion: 0.09
Nodes (29): maxDuration, POST(), t, BroadcastError, BroadcastPlan, BroadcastRecipientInput, CreateBroadcastParams, CreatedBroadcastPlan (+21 more)

### Community 31 - "server-mode.ts"
Cohesion: 0.15
Nodes (14): DELETE(), POST(), POST(), POST(), resetDemoDb(), CustomDemoBusinessConfig, DEMO_BUSINESS_COOKIE_NAME, DEMO_COOKIE_NAME (+6 more)

### Community 32 - "flows/types.ts"
Cohesion: 0.08
Nodes (33): APPOINTMENT_FORM, ENQUIRY_FORM, FAQ_BOT, FEEDBACK_FORM, FlowTemplate, FlowTemplateNode, FlowTemplateNodeType, keywords() (+25 more)

### Community 33 - "ssrf.ts"
Cohesion: 0.09
Nodes (24): RFC-6052, RFC-6890, deliverOne(), DELIVERY_TIMEOUT_MS, EndpointRow, MAX_CONSECUTIVE_FAILURES, recordFailure(), Calls (+16 more)

### Community 34 - "whatsapp/route.ts"
Cohesion: 0.12
Nodes (18): applyDemoStatusUpdates(), extractInboundMessages(), maxDuration, h, stopBody, POST(), POST(), AdminLike (+10 more)

### Community 35 - "tags/route.ts"
Cohesion: 0.10
Nodes (28): DELETE(), POST(), readTagId(), t, tagWriteErrorResponse(), context, mocks, params (+20 more)

### Community 36 - "api-context.ts"
Cohesion: 0.11
Nodes (22): API_KEY_PREFIX, generateApiKey(), GeneratedApiKey, hashApiKey(), looksLikeApiKey(), timingSafeHexEqual(), ApiKeyRow, findActiveKeyByHash() (+14 more)

### Community 37 - "001_initial_schema.sql"
Cohesion: 0.10
Nodes (29): contact_custom_values, contact_tags, contacts, deals, idx_contact_tags_contact, idx_contact_tags_tag, idx_contacts_phone, idx_contacts_user_id (+21 more)

### Community 38 - "Button"
Cohesion: 0.07
Nodes (64): sonner, ForgotPasswordPage(), LoginPage(), LoginPageInner(), handleDemoLaunch(), ResetPasswordPage(), Status, SignupPage() (+56 more)

### Community 39 - "conversations"
Cohesion: 0.09
Nodes (28): conversations, idx_conversations_contact_id, idx_conversations_user_id, idx_messages_conversation, idx_messages_message_id, messages, idx_message_reactions_conversation, idx_message_reactions_message (+20 more)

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
Cohesion: 0.08
Nodes (41): @dnd-kit/core, AgentsPage(), Tab, AiPlayground(), handleKeyDown(), send(), AiUsageCard(), Stat() (+33 more)

### Community 44 - "browser-notify.ts"
Cohesion: 0.14
Nodes (25): onToggle(), serverSnapshot(), useBrowserNotifications(), useBrowserNotifyPref(), BODY_MAX_CHARS, BROWSER_NOTIFY_CHANGE_EVENT, BROWSER_NOTIFY_STORAGE_KEY, BrowserNotifyPermission (+17 more)

### Community 45 - "message-status-sync.ts"
Cohesion: 0.11
Nodes (25): applyOrder(), canAdvanceMessageStatus(), FAILABLE_FROM, furthestReachableStatus(), isMessageStatus(), MESSAGE_STATUSES, statusesAdvanceableTo(), SUCCESS_LADDER (+17 more)

### Community 46 - "5. Screen Specs - Copy These Layouts"
Cohesion: 0.06
Nodes (30): 10. What to refuse, 1. Non-negotiables - ChatMitra Identity, 2. Tokens - Matched from Screenshots, 3. Typography - ChatMitra Style, 4. App Shell - Exact ChatMitra Layout, 5. Screen Specs - Copy These Layouts, 6. Components - ChatMitra Rules, 7. Data & Copy Rules for India (+22 more)

### Community 47 - "pagination.ts"
Cohesion: 0.14
Nodes (20): GET(), fakeSupabase(), mocks, GET(), serializeContact(), ApiConversation, ApiMessage, serializeMessage() (+12 more)

### Community 48 - "bar-chart.tsx"
Cohesion: 0.12
Nodes (26): BarChart, BarChartEventProps, BarChartProps, BaseEventProps, ChartLegend(), ChartTooltip(), ChartTooltipProps, deepEqual() (+18 more)

### Community 49 - "flows/engine.ts"
Cohesion: 0.15
Nodes (30): ActiveRunClosure, AdminClient, advanceCurrentNodeKey(), advanceFromNodeKey(), claimFallbackTransition(), claimReplyTransition(), closeActiveRun(), dispatchInboundToFlows() (+22 more)

### Community 50 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, @dagrejs/dagre@^3.1.3, date-fns@^4.4.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, linkify-react@^4.4.0 (+23 more)

### Community 51 - "automations/new/page.tsx"
Cohesion: 0.14
Nodes (24): expandFromSeeds(), NewAutomationPage(), NewAutomationPageInner(), SeedRow, uid(), BuilderStep, set(), AUTOMATION_TEMPLATES (+16 more)

### Community 52 - "conversation-list.tsx"
Cohesion: 0.11
Nodes (29): ContactWithTags, ContactSidebarProps, ConversationItemProps, ConversationListProps, STATUS_COLORS, MessageThreadProps, ContactFilters, CONVERSATION_SELECT (+21 more)

### Community 53 - "flows/page.tsx"
Cohesion: 0.14
Nodes (14): describeTrigger(), EmptyState(), FlowCard(), FlowRow, FlowsPage(), STATUS_COLORS, STATUS_LABELS(), TEMPLATE_ICONS (+6 more)

### Community 54 - "custom-business.ts"
Cohesion: 0.12
Nodes (29): BUSINESS_BLUEPRINTS, BusinessBlueprint, createCustomBusinessDemoSeed(), daysFromNow(), emojiOf(), INDIAN_CONTACTS_POOL, isoAgo(), makeUuid() (+21 more)

### Community 55 - "filename.ts"
Cohesion: 0.26
Nodes (14): clickAnchor(), downloadMediaMessage(), openInNewTab(), t, basenameFromUrl(), EXTENSION_BY_MIME, extensionForMime(), formatStamp() (+6 more)

### Community 56 - "library.ts"
Cohesion: 0.18
Nodes (17): initialIndustry(), PhoneCard(), renderBody(), TemplateGallery(), applyPreset(), decodeCustomDemoConfig(), industryForBusinessType(), LIBRARY_INDUSTRIES (+9 more)

### Community 57 - "env"
Cohesion: 0.08
Nodes (25): env, name, runs-on, steps, concurrency, cancel-in-progress, group, ENCRYPTION_KEY (+17 more)

### Community 58 - "peek-result.ts"
Cohesion: 0.27
Nodes (8): isPeekFailReason(), PEEK_FAIL_REASONS, PeekFail, PeekFailReason, PeekOk, PeekResult, RETRYABLE_PEEK_FAIL_REASONS, toPeekResult()

### Community 59 - "lead-source.ts"
Cohesion: 0.20
Nodes (12): copyLink(), applyLeadSource(), buildWaLink(), ContactLike, DbLike, extractSourceCodes(), LeadSource, META_AD_CODE (+4 more)

### Community 60 - "wa-identity.ts"
Cohesion: 0.19
Nodes (14): copyPhone(), cleanBsuid(), cleanUsername(), contactHandle(), hasUsableIdentity(), identityDisplayName(), isBusinessScopedUserId(), resolveInboundIdentity() (+6 more)

### Community 61 - "template-send-builder.ts"
Cohesion: 0.27
Nodes (11): buildBodyComponent(), buildButtonComponent(), buildHeaderComponent(), buildSendComponents(), buttonNeedsSendParam(), MetaSendComponent, MetaSendParameter, t (+3 more)

### Community 62 - "isUniqueViolation"
Cohesion: 0.20
Nodes (7): mocks, findOrCreateConversationRow(), resolveConversationByPhone(), ResolvedConversation, ContactRow, Script, SendMessageError

### Community 63 - "profiles"
Cohesion: 0.16
Nodes (15): profiles, public.remove_account_member(), public.set_member_role(), public.transfer_account_ownership(), enforce_profile_privilege_columns, public.enforce_profile_privilege_columns(), enforce_account_identity_columns, public.enforce_account_identity_columns() (+7 more)

### Community 64 - "webhook/route.test.ts"
Cohesion: 0.11
Nodes (16): from(), h, inboundRequest(), LEGACY_CONTACTS, mockDownloadMedia, mockFindExistingContact, mockGetMediaUrl, runStatusWebhook() (+8 more)

### Community 65 - "builder-tree.test.ts"
Cohesion: 0.15
Nodes (16): deleteStepAt(), moveStepAt(), updateStep(), StepListProps, atPath(), childPath(), mapAtPath(), moveAt() (+8 more)

### Community 66 - "Step2SelectAudience"
Cohesion: 0.20
Nodes (11): handleCsvChange(), handleFileChange(), BroadcastCsvContact, BroadcastCsvError, parseBroadcastCsv(), ParseBroadcastCsvResult, parseContactCsv(), ParseContactCsvResult (+3 more)

### Community 67 - "use-broadcast-sending.ts"
Cohesion: 0.08
Nodes (34): Step2Props, Step4Props, BroadcastApiResult, BroadcastPayload, BroadcastSendInterruption, BroadcastSendOutcome, CustomValueIndex, DeliveryLeaseInterrupted (+26 more)

### Community 68 - "message-bubble.tsx"
Cohesion: 0.19
Nodes (21): failureReason(), LocalizedInteractivePreview(), MessageBubble(), MessageContent(), StatusIcon(), TEMPLATE_BUTTON_ICONS, TemplateHeader(), MediaActionButton() (+13 more)

### Community 69 - "automations/engine.test.ts"
Cohesion: 0.10
Nodes (22): GET(), claimPendingExecution(), expireAwaitingReplies(), markPending(), requeueStalledExecutions(), resolveResumePoint(), resumeAwaitingReply(), resumePendingExecution() (+14 more)

### Community 70 - "interactive-builder.tsx"
Cohesion: 0.08
Nodes (30): MessageComposerProps, ButtonsEditor(), add(), Field(), InteractiveBuilderProps, KindButton(), ListEditor(), addRow() (+22 more)

### Community 72 - "knowledge/[id]/route.ts"
Cohesion: 0.15
Nodes (14): DELETE(), GET(), Params, PATCH(), t, GET(), POST(), t (+6 more)

### Community 73 - "business-reaction.ts"
Cohesion: 0.23
Nodes (10): MessageReactionsProps, businessReactionOn(), groupReactions(), ReactionGroup, removeBusinessReaction(), setBusinessReaction(), NOW, reactionsDb() (+2 more)

### Community 74 - "flow-editor-state.tsx"
Cohesion: 0.11
Nodes (30): NodeData, appendNode(), applyNodePositions(), BuilderState, buildNewNode(), defaultConfigFor(), FlowEditorContextValue, FlowEditorCtx (+22 more)

### Community 75 - "template-webhook.ts"
Cohesion: 0.13
Nodes (16): ALLOWED, clearsRejectionReason(), templateStatusFromWebhookEvent(), WEBHOOK_EVENT_STATUS, createStubForUnknownTemplate(), handleComponentsUpdate(), handleQualityUpdate(), handleStatusUpdate() (+8 more)

### Community 76 - "017_account_sharing.sql"
Cohesion: 0.09
Nodes (21): idx_account_invitations_account_pending, idx_accounts_one_per_owner, idx_automation_logs_account, idx_automation_pending_account, idx_automations_account, idx_broadcasts_account, idx_contact_notes_account, idx_contacts_account (+13 more)

### Community 77 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 78 - "app"
Cohesion: 0.09
Nodes (21): build, env_file, environment, healthcheck, ports, restart, NEXT_PUBLIC_APP_LOCALE, NEXT_PUBLIC_SITE_URL (+13 more)

### Community 79 - "updates"
Cohesion: 0.09
Nodes (21): dependency-type, update-types, dev-dependencies, supabase, types, dependency-name, day, interval (+13 more)

### Community 80 - "presence.ts"
Cohesion: 0.23
Nodes (11): PresenceMap, UsePresenceResult, formatLastSeen(), HEARTBEAT_MS, IDLE_AFTER_MS, OFFLINE_AFTER_MS, presenceLabel(), PresenceRow (+3 more)

### Community 81 - "package.json"
Cohesion: 0.08
Nodes (24): author, bugs, url, clsx@^2.1.1, @dnd-kit/utilities@^3.2.2, qrcode@^1.5.4, recharts@^3.10.1, description (+16 more)

### Community 82 - "flows/cron/route.ts"
Cohesion: 0.11
Nodes (19): GET(), call(), h, TimedOutRunRow, authenticateCron(), CronAuthResult, safeEqual(), closureForActiveRun() (+11 more)

### Community 83 - "submit/route.ts"
Cohesion: 0.05
Nodes (46): DELETE(), EDITABLE_STATUSES, isDryRun(), PATCH(), t, meta, params, patchTemplate() (+38 more)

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
Cohesion: 0.08
Nodes (25): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.8, prettier@^3.10.1, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/postcss@^4 (+17 more)

### Community 89 - "runs/page.tsx"
Cohesion: 0.19
Nodes (12): date-fns, EVENT_COLOR, EventLine(), EventRow, FlowRunsPage(), RunCard(), RunRow, STATUS_META (+4 more)

### Community 90 - "settings/page.tsx"
Cohesion: 0.13
Nodes (21): SettingsPage(), SettingsPageInner(), ModeToggle(), AppearancePanel(), ModeCard(), SecurityPanel(), OverviewCounts, WhatsAppStatus (+13 more)

### Community 91 - "usage/route.ts"
Cohesion: 0.22
Nodes (13): GET(), t, get(), h, UsageBody, UsageRow, DEFAULT_USAGE_TIME_ZONE, offsetMs() (+5 more)

### Community 92 - "flow-editor-shell.tsx"
Cohesion: 0.20
Nodes (15): FlowEditorPage(), FlowBuilder(), FlowCanvas(), FlowEditorShell(), LEGEND_TYPES, Props, SegButton(), useMatchMedia() (+7 more)

### Community 93 - "webhooks/route.ts"
Cohesion: 0.24
Nodes (13): GET(), POST(), ApiWebhookEndpoint, checkWebhookUrl(), generateWebhookSecret(), serializeWebhookEndpoint(), WEBHOOK_PUBLIC_COLUMNS, WEBHOOK_SECRET_PREFIX (+5 more)

### Community 94 - "callback.ts"
Cohesion: 0.22
Nodes (14): dynamic, GET(), mocks, CallbackFailure, DEFAULT_NEXT_PATH, EMAIL_OTP_TYPES, EmailLink, isEmailOtpType() (+6 more)

### Community 95 - "message-thread.tsx"
Cohesion: 0.11
Nodes (26): InboxPage(), InboxPageInner(), AiLastOutcome(), CHAT_MEDIA_BUCKET, SendMediaPayload, formatDateSeparator(), groupMessagesByDate(), ReplyDraft (+18 more)

### Community 96 - "react"
Cohesion: 0.06
Nodes (51): lucide-react, next-intl, react, DashboardPage(), DashboardPageInner(), InvitePage(), referralCode(), TYPE_ICON (+43 more)

### Community 97 - "template-validators.ts"
Cohesion: 0.37
Nodes (14): assertBodyContiguous(), countButtonsByType(), extractVariableIndices(), HeaderValidationResult, t, TEMPLATE_LIMITS, baseValid, validateBody() (+6 more)

### Community 98 - "public.dashboard_overview"
Cohesion: 0.12
Nodes (4): member_presence, member_presence_account_idx, public.touch_presence(), public.dashboard_overview()

### Community 99 - "Common causes and what wacrm shows"
Cohesion: 0.11
Nodes (17): Access token expired or invalid (code 190), Account restricted by Meta (code 131031, 368), Anything else, Common causes and what wacrm shows, Credentials valid, but no messages arrive, Number not registered with the Cloud API (code 133010), Phone Number ID is not an id, Phone number is under a different WABA (+9 more)

### Community 100 - "invitations/route.ts"
Cohesion: 0.19
Nodes (18): GET(), getBaseUrl(), isHostAllowed(), parseAllowedHosts(), POST(), t, GET(), ProfileRow (+10 more)

### Community 101 - "DealForm"
Cohesion: 0.18
Nodes (7): DealForm(), applyQuickFollowup(), handleAddTimelineNote(), loadContextForContact(), toLocalInputValue(), CONTACT_PICKER_LIMIT, withSelectedContact()

### Community 102 - "step3-personalize.tsx"
Cohesion: 0.22
Nodes (9): contactFields, isMediaHeaderType(), isValidHttpUrl(), MEDIA_HEADER_TYPES, MediaHeaderType, SAMPLE_CONTACT, Step3Personalize(), VariableMapping (+1 more)

### Community 103 - "paged-query.ts"
Cohesion: 0.18
Nodes (13): fetchTags(), handleCreate(), fetchAccountTags(), fetchAccountTemplates(), Recorded, chunk(), fetchAllInChunks(), fetchAllPages() (+5 more)

### Community 104 - "flow_runs"
Cohesion: 0.20
Nodes (15): flow_nodes, flow_run_events, flow_runs, flows, idx_flow_nodes_flow, idx_flow_run_events_run_time, idx_flow_run_events_run_type, idx_flow_runs_active_advanced (+7 more)

### Community 105 - "ai_knowledge_chunks"
Cohesion: 0.18
Nodes (14): ai_knowledge_chunks, ai_knowledge_chunks_account_id_idx, ai_knowledge_chunks_document_id_idx, ai_knowledge_chunks_embedding_idx, ai_knowledge_chunks_fts_idx, ai_knowledge_documents, ai_knowledge_documents_account_id_idx, ai_knowledge_documents_updated_at (+6 more)

### Community 106 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, render, value, body, attributes (+8 more)

### Community 107 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, outDir (+8 more)

### Community 108 - "kpi-tile.tsx"
Cohesion: 0.21
Nodes (16): KpiRow(), DeltaBadge(), KpiTile(), KpiTileSkeleton(), TargetBar(), TONE_CLASS, Sparkline(), computeStageProbability() (+8 more)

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
Cohesion: 0.15
Nodes (20): calculateReach(), AudienceType, countAudience(), CsvAudienceRow, fetchAllContacts(), fetchAudienceContactIds(), fetchContactsByIds(), fetchCustomFieldContactIds() (+12 more)

### Community 113 - "overrides"
Cohesion: 0.13
Nodes (15): overrides, @babel/core, brace-expansion@^1.0.0, brace-expansion@^5.0.0, fast-uri, hono, ip-address, js-yaml (+7 more)

### Community 114 - "flows/[id]/route.test.ts"
Cohesion: 0.12
Nodes (12): h, setStatus(), DANGLING_NODES, h, put(), VALID_NODES, createFakeDb(), from() (+4 more)

### Community 115 - "billing/page.tsx"
Cohesion: 0.24
Nodes (9): BillingPage(), TABS, TERM_MONTHS, BillingCycle, CREDIT_PRICE_INR, CYCLES, Plan, PlanId (+1 more)

### Community 116 - "proxy-response-headers.ts"
Cohesion: 0.29
Nodes (9): attachmentDisposition(), baseMimeType(), INLINE_AUDIO_TYPES, INLINE_IMAGE_TYPES, INLINE_VIDEO_TYPES, isInlineSafeMimeType(), MEDIA_PROXY_CACHE_CONTROL, MEDIA_PROXY_CSP (+1 more)

### Community 117 - "flows/engine.test.ts"
Cohesion: 0.17
Nodes (10): isAutoAdvancing(), isSuspending(), isTerminal(), builder(), BUTTONS_NODE, FLOW, h, LIST_NODE (+2 more)

### Community 118 - "contact-sidebar.tsx"
Cohesion: 0.09
Nodes (44): RFC-4180, AutomationCard(), BroadcastDetailPage(), handleDelete(), handleExport(), downloadBlob(), FunnelChart(), FunnelStep (+36 more)

### Community 119 - "template-components.ts"
Cohesion: 0.13
Nodes (20): Step1Props, Step3Props, TemplatePickerProps, TemplateFormData, LibraryTemplate, ResolvedTemplate, buildBodyComponent(), buildButtonPayload() (+12 more)

### Community 120 - "WACRM — Real WhatsApp Go-Live Checklist"
Cohesion: 0.15
Nodes (12): 0. Decide the layout (2 min), 10. Rollback, 1. Accounts you need, 2. Database (Supabase), 3. Environment variables (names only), 4. Meta app + WhatsApp number, 5. Connect it in WACRM, 6. Templates (needed for anything outside 24 hours) (+4 more)

### Community 121 - "send/route.test.ts"
Cohesion: 0.18
Nodes (11): CONTACT, conversationInserts, makeSupabaseMock(), builder(), insertResult(), selectResult(), terminal(), messageInserts (+3 more)

### Community 122 - "automations/validate.ts"
Cohesion: 0.40
Nodes (8): nonEmpty(), StepLike, t, validateOne(), validateStepsForActivation(), validateTriggerForActivation(), ValidationIssue, walk()

### Community 123 - "resolve-import-tags.ts"
Cohesion: 0.12
Nodes (14): ContactTagAssignment, findTagIdsByName(), moveContactTagLinks(), quotedNamePattern(), resolveImportTagIds(), ResolveImportTagsResult, retireSupersededTag(), SupersededTag (+6 more)

### Community 124 - "createClient"
Cohesion: 0.08
Nodes (32): AutomationLogsPage(), load(), StatusBadge(), StepRow(), FESTIVE_TEMPLATE_CREATED_AT, NewBroadcastPage(), NewBroadcastPageInner(), handleSaveDraft() (+24 more)

### Community 125 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 126 - "patch.ts"
Cohesion: 0.27
Nodes (8): QuickReplyKind, QuickReplyPatchResult, resolveQuickReplyPatch(), StoredQuickReply, t, interactiveRow, textRow, validPayload

### Community 127 - "run-integrity.test.ts"
Cohesion: 0.22
Nodes (7): activeRun(), GREETING_FLOW, h, hi, menuFlow(), NODES, setup()

### Community 128 - "WACRM — WhatsApp Business CRM for Indian SMBs"
Cohesion: 0.18
Nodes (10): 5-Minute Quick Start (Demo Mode — No API Keys Needed), Adding a New Business (Multi-Tenant Setup), Connecting the Official WhatsApp Business Cloud API Step-by-Step, Core Modules, Deploying to Vercel or Hostinger VPS (Docker), Option A: Vercel (Next.js App Router), Option B: Hostinger VPS with Docker, Running with Live Supabase (Local or Production) (+2 more)

### Community 129 - "template-message-view.ts"
Cohesion: 0.31
Nodes (7): bodyMatches(), escapeRegExp(), matchMessageTemplate(), TemplateMessageHeader, TemplateMessageView, templateNamesInMessages(), IMAGE_TEMPLATE

### Community 130 - "Message"
Cohesion: 0.22
Nodes (10): MediaLightboxProps, MessageActionsProps, MessageBubbleProps, UseRealtimeOptions, collectMediaGallery(), galleryIndexOf(), galleryKind(), MediaGalleryItem (+2 more)

### Community 131 - "dashboard-shell.tsx"
Cohesion: 0.05
Nodes (50): DashboardShell(), DashboardShellInner(), Icon, IntegrationsPage(), LIVE, SOON, DashboardLayout(), metadata (+42 more)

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
Cohesion: 0.25
Nodes (4): calls, uploadResumableMedia(), RFC-1918, uploadedAs()

### Community 137 - "use-unread-notifications.ts"
Cohesion: 0.40
Nodes (7): useUnreadNotifications(), NO_CHANGE, NotificationChange, notificationsAccountFilter(), UnreadCountChange, unreadCountChange(), Notification

### Community 138 - "meta-send.test.ts"
Cohesion: 0.20
Nodes (6): BASE_ROW, BODY_COMPONENT, fetchMock, FetchResult, SEND_ARGS, state

### Community 139 - "dispatch.test.ts"
Cohesion: 0.22
Nodes (8): builder(), dispatch(), engineSendText, h, KEYWORD_FLOW, NODES, rows(), ParsedInbound

### Community 140 - "safety.ts"
Cohesion: 0.33
Nodes (7): AI_FALLBACK_NEEDS_HUMAN_REPLY, AI_SAFETY_SYSTEM_RULES, detectCustomerLanguage(), DetectedLanguage, evaluateAiSafetyAndReply(), HINGLISH_HINTS, SafeAiReplyResult

### Community 141 - "pipeline-settings.tsx"
Cohesion: 0.19
Nodes (11): ColorSwatch(), PipelineSettings(), handleSave(), PipelineSettingsProps, SortableStageRow(), STAGE_COLORS, buildStageUpdateRows(), reconcileStages() (+3 more)

### Community 142 - "scopes.ts"
Cohesion: 0.46
Nodes (6): API_SCOPES, ApiScope, hasScope(), isApiScope(), normalizeScopes(), SCOPE_DESCRIPTIONS

### Community 143 - "addContactTag"
Cohesion: 0.39
Nodes (7): handleBulkTag(), toggleTag(), handleSubmit(), addContactTag(), ContactTagMutationResult, deleteContactTag(), mutateContactTag()

### Community 144 - "CustomFieldsPanel"
Cohesion: 0.38
Nodes (5): CustomFieldsPanel(), handleCreate(), handleRename(), isDuplicate(), FieldRow()

### Community 145 - "activity-grouping.ts"
Cohesion: 0.50
Nodes (3): groupInboundMessages(), InboundMessageGroup, InboundMessageRow

### Community 146 - "notifications"
Cohesion: 0.39
Nodes (6): idx_notifications_user_created, idx_notifications_user_unread, notifications, notify_conversation_assigned(), on_conversation_assigned, public.notify_conversation_assigned()

### Community 150 - "contactSearchFilter"
Cohesion: 0.61
Nodes (6): contactSearchFilter(), ContactSearchOptions, contactSearchPattern(), escapeLikeUnderscore(), phoneSearchDigits(), sanitizeContactSearch()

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

### Community 156 - "useAuth"
Cohesion: 0.10
Nodes (27): NotificationsPage(), ProjectsPage(), RequireRole(), LockedFeatureCard(), AiThreadBanner(), AiThreadBannerProps, Banner(), BannerButton() (+19 more)

### Community 157 - "error-screen.tsx"
Cohesion: 0.38
Nodes (5): DashboardError(), GlobalError(), ErrorScreen(), isChunkLoadError(), reloadOnceForChunkError()

### Community 158 - "supabase-adapter.ts"
Cohesion: 0.12
Nodes (11): getDemoUserFromCookieHeader(), browserListeners, createDemoBrowserClient(), createDemoClientFromTransport(), DemoTransport, RealtimeListener, Transport, DemoFilterOp (+3 more)

### Community 159 - "065_referrals.sql"
Cohesion: 0.40
Nodes (4): accounts_set_referral_code, idx_accounts_referral_code, idx_accounts_referred_by, public.set_referral_code()

### Community 160 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Related, Summary, Test plan, What changed

### Community 161 - "icon.tsx"
Cohesion: 0.40
Nodes (3): contentType, runtime, size

### Community 162 - "next.config.ts"
Cohesion: 0.33
Nodes (3): nextConfig, SECURITY_HEADERS, withNextIntl

### Community 163 - "mirror-inbound-media.ts"
Cohesion: 0.23
Nodes (9): MEDIA_MAX_BYTES, kindForMime(), MIRROR_BUCKET, MIRROR_FOLDER, mirrorFileName(), mirrorInboundMedia(), MirrorStorage, normalizeMimeType() (+1 more)

### Community 164 - "reply-target.ts"
Cohesion: 0.50
Nodes (3): parseReplyTarget(), REPLY_TARGET_MAX, REPLY_TARGET_MIN

### Community 165 - "Code of Conduct"
Cohesion: 0.50
Nodes (3): Code of Conduct, Enforcement, Reporting

### Community 169 - "pt-context.test.tsx"
Cohesion: 0.21
Nodes (7): react-dom@19.2.4, react-dom, themeState, buildHandoffSummary(), truncate(), Translate, notificationText()

### Community 170 - "contacts.ts"
Cohesion: 0.14
Nodes (18): maxDuration, PATCH(), POST(), mocks, addContactTags(), ApiContact, CONTACT_SELECT, ContactError (+10 more)

### Community 171 - "decrypt"
Cohesion: 0.15
Nodes (20): bad(), DELETE(), GET(), POST(), t, h, post(), GET() (+12 more)

### Community 203 - "whatsapp-config.tsx"
Cohesion: 0.13
Nodes (17): class-variance-authority, AccountAccessAlert(), ConnectionStatus, MetaErrorMeta, MetaFailure, ResetReason, WabaSubscription, WhatsAppConfig() (+9 more)

### Community 205 - "flow-canvas.tsx"
Cohesion: 0.11
Nodes (27): ContactDetailView(), NodeCard(), ADD_NODE_TYPES, FlowCanvasInner(), FlowNodeCard(), NODE_TYPES, NodeEditSheet(), slotColor() (+19 more)

### Community 206 - "contacts/page.tsx"
Cohesion: 0.08
Nodes (30): BroadcastsPage(), fetchBroadcasts(), handleVisibilityChange(), startPolling(), stopPolling(), percent(), RateCell(), ContactsPage() (+22 more)

### Community 209 - "custom-value-writes.ts"
Cohesion: 0.40
Nodes (4): saveCustomFields(), CustomValueRow, CustomValueWritePlan, planCustomValueWrites()

### Community 214 - "TemplateManager"
Cohesion: 0.14
Nodes (11): TemplatesPage(), emptyButton(), TemplateManager(), addButton(), buildSubmitPayload(), changeButtonType(), fetchTemplates(), handleDemoStatusChange() (+3 more)

### Community 215 - "account.test.ts"
Cohesion: 0.40
Nodes (3): BuilderCall, createClient, makeClient()

### Community 216 - "template-manager.tsx"
Cohesion: 0.11
Nodes (19): CATEGORIES, categoryColors, COMMON_LANGUAGE_CODES, emptyForm, HEADER_FORMATS, HeaderFormat, STATUS_GROUPS, StatusFilter (+11 more)

## Knowledge Gaps
- **7 isolated node(s):** `RFC-4180`, `PATH`, `RFC-6052`, `RFC-6890`, `RFC-1918` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1556 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `messages.test.ts` to `auto-reply.ts`, `auto-reply.ts`, `toErrorResponse`, `@supabase/supabase-js`, `cn`, `overview.ts`, `whatsapp/config/route.ts`, `broadcast-status.ts`, `meta-api.ts`, `vision.ts`, `blob-cache.ts`, `webhook/route.ts`, `message-composer.tsx`, `messages.test.ts`, `phone-utils.ts`, `broadcast-core.ts`, `ssrf.ts`, `whatsapp/route.ts`, `tags/route.ts`, `api-context.ts`, `requireApiKey`, `contact-detail-view.tsx`, `browser-notify.ts`, `message-status-sync.ts`, `pagination.ts`, `automations/new/page.tsx`, `conversation-list.tsx`, `custom-business.ts`, `filename.ts`, `library.ts`, `peek-result.ts`, `lead-source.ts`, `wa-identity.ts`, `template-send-builder.ts`, `isUniqueViolation`, `webhook/route.test.ts`, `builder-tree.test.ts`, `Step2SelectAudience`, `use-broadcast-sending.ts`, `message-bubble.tsx`, `automations/engine.test.ts`, `interactive-builder.tsx`, `knowledge/[id]/route.ts`, `business-reaction.ts`, `flow-editor-state.tsx`, `template-webhook.ts`, `presence.ts`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `account-status-cache.test.ts`, `flows/validate.ts`, `devDependencies`, `usage/route.ts`, `webhooks/route.ts`, `callback.ts`, `message-thread.tsx`, `react`, `template-validators.ts`, `invitations/route.ts`, `DealForm`, `paged-query.ts`, `broadcast-audience.ts`, `flows/[id]/route.test.ts`, `proxy-response-headers.ts`, `flows/engine.test.ts`, `contact-sidebar.tsx`, `template-components.ts`, `send/route.test.ts`, `automations/validate.ts`, `resolve-import-tags.ts`, `patch.ts`, `run-integrity.test.ts`, `template-message-view.ts`, `Message`, `dashboard-shell.tsx`, `template-header-handle.test.ts`, `use-unread-notifications.ts`, `meta-send.test.ts`, `dispatch.test.ts`, `safety.ts`, `pipeline-settings.tsx`, `scopes.ts`, `activity-grouping.ts`, `contactSearchFilter`, `useAuth`, `error-screen.tsx`, `next.config.ts`, `mirror-inbound-media.ts`, `reply-target.ts`, `pt-context.test.tsx`, `contacts.ts`, `decrypt`, `flow-canvas.tsx`, `contacts/page.tsx`, `custom-value-writes.ts`, `account.test.ts`, `template-manager.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `PATH`, `RFC-6052` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.06309454474859251 - nodes in this community are weakly interconnected._
- **Why does `next` connect `toErrorResponse` to `Button`, `auto-reply.ts`, `auto-reply.ts`, `dashboard-shell.tsx`, `@supabase/supabase-js`, `overview.ts`, `whatsapp/config/route.ts`, `automation-builder.tsx`, `(auth)/layout.tsx`, `meta-api.ts`, `webhook/route.ts`, `messages.test.ts`, `join/layout.tsx`, `useAuth`, `broadcast-core.ts`, `server-mode.ts`, `icon.tsx`, `next.config.ts`, `tags/route.ts`, `whatsapp/route.ts`, `api-context.ts`, `Button`, `use-theme.tsx`, `contacts.ts`, `decrypt`, `contact-detail-view.tsx`, `browser-notify.ts`, `dependencies`, `automations/new/page.tsx`, `flows/page.tsx`, `isUniqueViolation`, `automations/engine.test.ts`, `knowledge/[id]/route.ts`, `flow-editor-state.tsx`, `contacts/page.tsx`, `package.json`, `flows/cron/route.ts`, `submit/route.ts`, `runs/page.tsx`, `settings/page.tsx`, `usage/route.ts`, `flow-editor-shell.tsx`, `message-thread.tsx`, `react`, `invitations/route.ts`, `billing/page.tsx`, `contact-sidebar.tsx`, `createClient`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `auto-reply.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0734006734006734 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Button`, `quick-replies-manager.tsx`, `dashboard-shell.tsx`, `overview.ts`, `flow-builder.tsx`, `automation-builder.tsx`, `SendListForm`, `message-composer.tsx`, `members-tab.tsx`, `useAuth`, `Button`, `contact-detail-view.tsx`, `bar-chart.tsx`, `conversation-list.tsx`, `flows/page.tsx`, `library.ts`, `message-bubble.tsx`, `interactive-builder.tsx`, `business-reaction.ts`, `flow-editor-state.tsx`, `whatsapp-config.tsx`, `flow-canvas.tsx`, `contacts/page.tsx`, `runs/page.tsx`, `settings/page.tsx`, `flow-editor-shell.tsx`, `message-thread.tsx`, `react`, `kpi-tile.tsx`, `billing/page.tsx`, `contact-sidebar.tsx`, `createClient`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `quick-replies-manager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08181818181818182 - nodes in this community are weakly interconnected._
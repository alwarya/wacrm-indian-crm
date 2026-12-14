import type { AutomationTriggerType } from '@/types'

export interface TriggerMeta {
  /** Tailwind classes for the Badge pill on the list row. */
  pillClass: string
}

/**
 * The user-visible trigger name lives in the message catalogue
 * (`Automations.builder.triggers.<id>.label`); this module only carries
 * the styling so it stays free of React and of locale.
 */
export const TRIGGER_META: Record<AutomationTriggerType, TriggerMeta> = {
  new_message_received: {
    pillClass: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
  },
  first_inbound_message: {
    pillClass: 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300',
  },
  keyword_match: {
    pillClass: 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300',
  },
  after_hours: {
    pillClass: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  },
  new_contact_created: {
    pillClass: 'border-primary/30 bg-primary/10 text-primary',
  },
  conversation_assigned: {
    pillClass: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  },
  tag_added: {
    pillClass: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  time_based: {
    pillClass: 'border-slate-500/30 bg-slate-500/10 text-muted-foreground',
  },
  interactive_reply: {
    pillClass: 'border-pink-500/30 bg-pink-500/10 text-pink-700 dark:text-pink-300',
  },
}

export function isKnownTrigger(t: string): t is AutomationTriggerType {
  return Object.prototype.hasOwnProperty.call(TRIGGER_META, t)
}

const FALLBACK_TRIGGER_LABELS: Record<string, string> = {
  after_hours: 'After Business Hours',
  new_message_received: 'New Message Received',
  first_inbound_message: 'First Message from Contact',
  keyword_match: 'Keyword Match',
  interactive_reply: 'Button / List Reply',
  new_contact_created: 'New Contact Created',
  conversation_assigned: 'Conversation Assigned',
  tag_added: 'Tag Added',
  time_based: 'Time-Based',
}

const FALLBACK_TRIGGER_HINTS: Record<string, string> = {
  after_hours: 'When a customer messages outside business hours (IST default)',
  new_message_received: 'Any incoming message',
  first_inbound_message: 'First time this contact messages you',
  keyword_match: 'Message contains specific keyword(s)',
  interactive_reply: 'Customer taps a button or list row',
  new_contact_created: 'When a new contact is created',
  conversation_assigned: 'When assigned to a team member',
  tag_added: 'When a tag is added',
  time_based: 'On a recurring schedule',
}

const FALLBACK_STEP_LABELS: Record<string, string> = {
  move_pipeline_stage: 'Move Pipeline Stage',
  create_followup_task: 'Create Follow-up Task',
  notify_owner: 'Notify Business Owner',
  send_message: 'Send Text Message',
  send_buttons: 'Send Reply Buttons',
  send_list: 'Send List Menu',
  send_template: 'Send Template',
  add_tag: 'Add Tag',
  remove_tag: 'Remove Tag',
  assign_conversation: 'Assign to Agent',
  update_contact_field: 'Update Contact Field',
  create_deal: 'Create Pipeline Deal',
  wait: 'Wait / Delay',
  condition: 'IF Condition Branch',
  send_webhook: 'Send Webhook',
  close_conversation: 'Close Conversation',
}

export function safeTriggerLabel(
  triggerType: string,
  tTriggers: ((key: string) => string) & { has?: (key: string) => boolean },
): string {
  const key = `${triggerType}.label`
  if (tTriggers.has?.(key)) return tTriggers(key)
  return FALLBACK_TRIGGER_LABELS[triggerType] ?? triggerType
}

export function safeTriggerHint(
  triggerType: string,
  tTriggers: ((key: string) => string) & { has?: (key: string) => boolean },
): string {
  const key = `${triggerType}.hint`
  if (tTriggers.has?.(key)) return tTriggers(key)
  return FALLBACK_TRIGGER_HINTS[triggerType] ?? ''
}

export function safeStepLabel(
  stepType: string,
  tSteps: ((key: string) => string) & { has?: (key: string) => boolean },
): string {
  if (tSteps.has?.(stepType)) return tSteps(stepType)
  return FALLBACK_STEP_LABELS[stepType] ?? stepType
}

export function triggerMeta(t: AutomationTriggerType | string): TriggerMeta {
  return (
    TRIGGER_META[t as AutomationTriggerType] ?? {
      pillClass: 'border-slate-500/30 bg-slate-500/10 text-muted-foreground',
    }
  )
}

export type RelativeTimeKey = 'never' | 'justNow' | 'minutesAgo' | 'hoursAgo' | 'daysAgo'

/**
 * Translator for the `Automations.relative` namespace. Typed loosely so
 * next-intl's `useTranslations("Automations.relative")` result can be
 * passed straight in without this module importing React or next-intl.
 */
export type RelativeTimeTranslator = (key: RelativeTimeKey, values?: { n: number }) => string

export function formatRelative(
  iso: string | null | undefined,
  t: RelativeTimeTranslator,
): string {
  if (!iso) return t('never')
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return t('never')
  const diffSec = Math.round((Date.now() - then) / 1000)
  if (diffSec < 60) return t('justNow')
  if (diffSec < 3600) return t('minutesAgo', { n: Math.floor(diffSec / 60) })
  if (diffSec < 86400) return t('hoursAgo', { n: Math.floor(diffSec / 3600) })
  if (diffSec < 2_592_000) return t('daysAgo', { n: Math.floor(diffSec / 86400) })
  return new Date(iso).toLocaleDateString()
}

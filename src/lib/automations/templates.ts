import type {
  AutomationStepConfig,
  AutomationStepType,
  AutomationTriggerConfig,
  AutomationTriggerType,
} from '@/types'
import { getT } from '@/lib/i18n/translate'

export type TemplateSlug =
  | 'welcome_message'
  | 'out_of_office'
  | 'lead_qualifier'
  | 'follow_up_reminder'
  | 'baker_order_confirmation'

export interface TemplateStepSeed {
  step_type: AutomationStepType
  step_config: AutomationStepConfig
  branch?: 'yes' | 'no' | null
  /** Index (within this seed list) of the Condition parent, if nested. */
  parent_index?: number | null
}

export interface AutomationTemplateDefinition {
  slug: TemplateSlug
  name: string
  description: string
  trigger_type: AutomationTriggerType
  trigger_config: AutomationTriggerConfig
  steps: TemplateStepSeed[]
}

const t = getT('StarterAutomations')

export const AUTOMATION_TEMPLATES: Record<TemplateSlug, AutomationTemplateDefinition> = {
  welcome_message: {
    slug: 'welcome_message',
    name: t('welcome_message.name'),
    description: t('welcome_message.description'),
    // first_inbound_message (added in PR #33) catches both brand-new
    // contacts AND manually-added/imported contacts on their first-ever
    // reply, which is what a user setting up a "welcome" automation
    // almost always wants. new_contact_created would miss the
    // manually-imported case.
    trigger_type: 'first_inbound_message',
    trigger_config: {},
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: t('welcome_message.text'),
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },
  out_of_office: {
    slug: 'out_of_office',
    name: t('out_of_office.name'),
    description: t('out_of_office.description'),
    trigger_type: 'after_hours',
    trigger_config: {},
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Namaste {{name}}! Our team is offline right now (Business hours: 9:00 AM - 8:00 PM IST). We have logged your message and will reply first thing tomorrow morning.',
        },
      },
      {
        step_type: 'create_followup_task',
        step_config: {
          title: 'Reply to after-hours enquiry from {{name}}',
          due_hours: 12,
        },
      },
    ],
  },
  lead_qualifier: {
    slug: 'lead_qualifier',
    name: 'Fees / Price List Auto-Reply',
    description: 'Auto-reply when customer asks about fees, pricing, batch timings, or says hi.',
    trigger_type: 'keyword_match',
    trigger_config: {
      keywords: ['fees', 'fee', 'price', 'rate', 'pricing', 'timing', 'timings', 'hi'],
      match_type: 'contains',
    },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Namaste {{name}}! Thanks for enquiring.\n• Tuition / Course Fee: ₹45,000/yr (UPI / 2 installments)\n• Morning Batch: 7:30 AM - 9:30 AM IST\n• Evening Batch: 5:00 PM - 7:00 PM IST\nReply DEMO to book a free trial class!',
        },
      },
      {
        step_type: 'create_followup_task',
        step_config: {
          title: 'Follow up with {{name}} on fees & demo class',
          due_hours: 24,
        },
      },
    ],
  },
  follow_up_reminder: {
    slug: 'follow_up_reminder',
    name: 'Missed Lead Follow-up (24h)',
    description: t('follow_up_reminder.description'),
    trigger_type: 'new_message_received',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 24, unit: 'hours' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: t('follow_up_reminder.text'),
        },
      },
      {
        step_type: 'notify_owner',
        step_config: {
          title: '24h follow-up sent to {{name}}',
          message: 'Automated 24h nudge sent to {{name}} ({{phone}}). Please review conversation.',
        },
      },
    ],
  },
  baker_order_confirmation: {
    slug: 'baker_order_confirmation',
    name: 'Order Confirmation (Home Bakers)',
    description: 'Confirm custom cake orders automatically and alert owner to collect UPI advance.',
    trigger_type: 'keyword_match',
    trigger_config: {
      keywords: ['cake', 'chocolate cake', 'order', 'eggless', 'kg', 'pastry'],
      match_type: 'contains',
    },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Thank you {{name}}! We received your cake enquiry ("{{last_message}}"). Our baker will confirm slot & share UPI details for 50% booking advance shortly!',
        },
      },
      {
        step_type: 'create_followup_task',
        step_config: {
          title: 'Confirm cake weight, flavour & UPI advance with {{name}}',
          due_hours: 4,
        },
      },
      {
        step_type: 'notify_owner',
        step_config: {
          title: 'New Cake Order Enquiry from {{name}}',
          message: 'Customer wrote: {{last_message}}',
        },
      },
    ],
  },
}

export function getTemplate(slug: string): AutomationTemplateDefinition | null {
  return AUTOMATION_TEMPLATES[slug as TemplateSlug] ?? null
}

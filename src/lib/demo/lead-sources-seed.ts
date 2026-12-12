import { DEMO_ACCOUNT_ID } from './mode';
import type { DemoDatabaseState } from './seed';

const DEMO_SOURCES = [
  { code: 'shop-poster', label: 'Shop Poster' },
  { code: 'instagram-bio', label: 'Instagram Bio' },
  { code: 'diwali-offer', label: 'Diwali Offer' },
] as const;

/** Tag cycle for demo leads; null = deliberately untracked. */
const TAG_CYCLE: Array<{ code: string; label: string } | null> = [
  { code: 'shop-poster', label: 'Shop Poster' },
  { code: 'instagram-bio', label: 'Instagram Bio' },
  { code: 'meta_ad', label: 'Meta Ad: Festive Offer' },
  { code: 'diwali-offer', label: 'Diwali Offer' },
  null,
  { code: 'shop-poster', label: 'Shop Poster' },
];

/**
 * Adds demo lead sources and tags the WhatsApp-sourced demo contacts with
 * them, so the Lead sources screen and the contact list look alive in a
 * sales demo. Deterministic; mutates and returns `state`.
 */
export function withDemoLeadSources(state: DemoDatabaseState): DemoDatabaseState {
  const createdAt = new Date(Date.now() - 5 * 24 * 60 * 60_000).toISOString();
  state.lead_sources = DEMO_SOURCES.map((s, i) => ({
    id: `55555555-5555-4555-8555-5555555555${String(i + 1).padStart(2, '0')}`,
    account_id: DEMO_ACCOUNT_ID,
    code: s.code,
    label: s.label,
    created_by: null,
    created_at: createdAt,
  }));

  let n = 0;
  for (const contact of state.contacts) {
    if (contact.source !== 'whatsapp') continue;
    const tag = TAG_CYCLE[n % TAG_CYCLE.length];
    n += 1;
    contact.lead_source = tag?.label ?? null;
    contact.lead_source_code = tag?.code ?? null;
  }
  return state;
}

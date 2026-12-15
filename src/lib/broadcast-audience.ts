import type { SupabaseClient } from '@supabase/supabase-js';

import { fetchAllInChunks, fetchAllPages } from '@/lib/supabase/paged-query';
import type { Contact } from '@/types';

export type CustomFieldOperator = 'is' | 'is_not' | 'contains';

export interface CustomFieldFilter {
  fieldId: string;
  operator: CustomFieldOperator;
  value: string;
}

export type AudienceType = 'all' | 'tags' | 'stage' | 'custom_field' | 'csv';

export interface CsvAudienceRow {
  phone: string;
  name?: string;
}

export interface AudienceConfig {
  type: AudienceType;
  tagIds?: string[];
  stageIds?: string[];
  customField?: CustomFieldFilter;
  csvContacts?: CsvAudienceRow[];
  excludeTagIds?: string[];
  optedInOnly?: boolean;
  /** Skip contacts that already got a broadcast in the last
   *  {@link RECENT_BROADCAST_HOURS} hours (Meta quality guidance: don't
   *  send many messages in a short time). */
  skipRecentlyMessaged?: boolean;
}

/** One broadcast per customer per day at most. */
export const RECENT_BROADCAST_HOURS = 24;

async function withContext<T>(label: string, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to fetch ${label}: ${message}`);
  }
}

export function fetchTaggedContactIds(
  db: SupabaseClient,
  tagIds: readonly string[],
): Promise<Set<string>> {
  return withContext('contact tags', async () => {
    const rows = await fetchAllInChunks<{ contact_id: string }, string>(
      tagIds,
      (slice, from, to) =>
        db
          .from('contact_tags')
          .select('contact_id')
          .in('tag_id', slice)
          .order('id')
          .range(from, to),
    );
    return new Set(rows.map((row) => row.contact_id));
  });
}

export function fetchStageContactIds(
  db: SupabaseClient,
  stageIds: readonly string[],
): Promise<Set<string>> {
  return withContext('pipeline stage deals', async () => {
    const rows = await fetchAllInChunks<{ contact_id: string | null }, string>(
      stageIds,
      (slice, from, to) =>
        db
          .from('deals')
          .select('contact_id')
          .in('stage_id', slice)
          .order('id')
          .range(from, to),
    );
    const ids = new Set<string>();
    for (const row of rows) {
      if (row.contact_id) ids.add(row.contact_id);
    }
    return ids;
  });
}

export function fetchCustomFieldContactIds(
  db: SupabaseClient,
  filter: CustomFieldFilter,
): Promise<Set<string>> {
  return withContext('custom field matches', async () => {
    const { fieldId, operator, value } = filter;
    const rows = await fetchAllPages<{ contact_id: string }>((from, to) => {
      let query = db
        .from('contact_custom_values')
        .select('contact_id')
        .eq('custom_field_id', fieldId);
      if (operator === 'is') query = query.eq('value', value);
      else if (operator === 'is_not') query = query.neq('value', value);
      else query = query.ilike('value', `%${value}%`);
      return query.order('id').range(from, to);
    });
    return new Set(rows.map((row) => row.contact_id));
  });
}

export function fetchContactsByIds(
  db: SupabaseClient,
  ids: readonly string[],
): Promise<Contact[]> {
  return withContext('contacts', () =>
    fetchAllInChunks<Contact, string>(ids, (slice, from, to) =>
      db.from('contacts').select('*').in('id', slice).order('id').range(from, to),
    ),
  );
}

export function fetchAllContacts(db: SupabaseClient): Promise<Contact[]> {
  return withContext('contacts', () =>
    fetchAllPages<Contact>((from, to) =>
      db.from('contacts').select('*').order('id').range(from, to),
    ),
  );
}

/**
 * Contacts that were sent a broadcast (not a failed one) in the last
 * {@link RECENT_BROADCAST_HOURS} hours. RLS scopes the rows to the account.
 */
export function fetchRecentlyBroadcastContactIds(
  db: SupabaseClient,
  now: Date = new Date(),
): Promise<Set<string>> {
  const since = new Date(now.getTime() - RECENT_BROADCAST_HOURS * 3600_000).toISOString();
  return withContext('recent broadcast recipients', async () => {
    const rows = await fetchAllPages<{ contact_id: string | null }>((from, to) =>
      db
        .from('broadcast_recipients')
        .select('contact_id')
        .gte('created_at', since)
        .neq('status', 'failed')
        .order('id')
        .range(from, to),
    );
    const ids = new Set<string>();
    for (const row of rows) if (row.contact_id) ids.add(row.contact_id);
    return ids;
  });
}

async function fetchExcludedIds(
  db: SupabaseClient,
  audience: AudienceConfig,
): Promise<Set<string>> {
  const excluded =
    audience.excludeTagIds && audience.excludeTagIds.length > 0
      ? await fetchTaggedContactIds(db, audience.excludeTagIds)
      : new Set<string>();
  if (audience.skipRecentlyMessaged) {
    for (const id of await fetchRecentlyBroadcastContactIds(db)) excluded.add(id);
  }
  return excluded;
}

function hasCustomFieldFilter(
  audience: AudienceConfig,
): audience is AudienceConfig & { customField: CustomFieldFilter } {
  return Boolean(audience.customField?.fieldId);
}

async function fetchAudienceContactIds(
  db: SupabaseClient,
  audience: AudienceConfig,
): Promise<Set<string> | null> {
  if (audience.type === 'tags' && audience.tagIds && audience.tagIds.length > 0) {
    return fetchTaggedContactIds(db, audience.tagIds);
  }
  if (audience.type === 'stage' && audience.stageIds && audience.stageIds.length > 0) {
    return fetchStageContactIds(db, audience.stageIds);
  }
  if (audience.type === 'custom_field' && hasCustomFieldFilter(audience)) {
    return fetchCustomFieldContactIds(db, audience.customField);
  }
  return null;
}

export async function countOptedOutContacts(db: SupabaseClient): Promise<number> {
  const { count, error } = await db
    .from('contacts')
    .select('id', { count: 'exact', head: true })
    .eq('opted_in', false);
  if (error) return 0;
  return count ?? 0;
}

async function fetchOptedOutContactIds(db: SupabaseClient): Promise<Set<string>> {
  const rows = await fetchAllPages<{ id: string }>((from, to) =>
    db.from('contacts').select('id').eq('opted_in', false).order('id').range(from, to),
  );
  return new Set(rows.map((r) => r.id));
}

export async function resolveAudienceContacts(
  db: SupabaseClient,
  audience: AudienceConfig,
  resolveCsv: (rows: CsvAudienceRow[]) => Promise<Contact[]>,
): Promise<Contact[]> {
  const excluded = await fetchExcludedIds(db, audience);
  // WhatsApp Business compliance: always exclude contacts that have explicitly
  // opted out (`opted_in === false`), even if matched by tag/stage/CSV.
  const keep = (contact: Contact) =>
    !excluded.has(contact.id) && contact.opted_in !== false;

  if (audience.type === 'all') {
    return (await fetchAllContacts(db)).filter(keep);
  }
  if (audience.type === 'csv') {
    if (!audience.csvContacts) return [];
    return (await resolveCsv(audience.csvContacts)).filter(keep);
  }

  const ids = await fetchAudienceContactIds(db, audience);
  if (!ids) return [];
  const wanted = [...ids].filter((id) => !excluded.has(id));
  if (wanted.length === 0) return [];
  return (await fetchContactsByIds(db, wanted)).filter(
    (c) => c.opted_in !== false,
  );
}

export async function countAudience(
  db: SupabaseClient,
  audience: AudienceConfig,
): Promise<number | null> {
  if (audience.type === 'csv') {
    return audience.csvContacts && audience.csvContacts.length > 0
      ? audience.csvContacts.length
      : null;
  }

  if (audience.type === 'all') {
    const { count, error } = await db
      .from('contacts')
      .select('id', { count: 'exact', head: true });
    if (error) throw new Error(`Failed to count contacts: ${error.message}`);
    const total = count ?? 0;
    const excluded = await fetchExcludedIds(db, audience);
    if (audience.optedInOnly) {
      const optedOut = await fetchOptedOutContactIds(db);
      for (const id of optedOut) excluded.add(id);
    }
    return Math.max(0, total - excluded.size);
  }

  if (audience.type === 'custom_field' && !audience.customField?.value) {
    return null;
  }

  const ids = await fetchAudienceContactIds(db, audience);
  if (!ids) return null;
  const excluded = await fetchExcludedIds(db, audience);
  if (audience.optedInOnly) {
    const optedOut = await fetchOptedOutContactIds(db);
    for (const id of optedOut) excluded.add(id);
  }
  let size = 0;
  for (const id of ids) if (!excluded.has(id)) size++;
  return size;
}

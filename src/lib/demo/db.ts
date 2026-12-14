import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { EventEmitter } from 'node:events';
import { createDemoSeed, type DemoDatabaseState } from './seed';
import { createCustomBusinessDemoSeed } from './custom-business';
import {
  DEMO_ACCOUNT_ID,
  DEMO_OWNER_ID,
  type CustomDemoBusinessConfig,
} from './mode';

import type {
  DemoFilterOp,
  DemoOrderOp,
  DemoQueryRequest,
  DemoQueryResult,
  DemoRealtimeEvent,
} from './types';

export type {
  DemoFilterOp,
  DemoOrderOp,
  DemoQueryRequest,
  DemoQueryResult,
  DemoRealtimeEvent,
} from './types';

const DEMO_DB_PATH = '/tmp/folloup-demo-db-v1.json';

const g = globalThis as unknown as {
  __folloupDemoDb?: DemoDatabaseState;
  __folloupDemoEvents?: EventEmitter;
};

export function getDemoEvents(): EventEmitter {
  if (!g.__folloupDemoEvents) {
    g.__folloupDemoEvents = new EventEmitter();
    g.__folloupDemoEvents.setMaxListeners(100);
  }
  return g.__folloupDemoEvents;
}

export function getDemoDb(): DemoDatabaseState {
  if (g.__folloupDemoDb) return g.__folloupDemoDb;
  try {
    if (existsSync(DEMO_DB_PATH)) {
      const raw = readFileSync(DEMO_DB_PATH, 'utf8');
      const parsed = JSON.parse(raw) as DemoDatabaseState;
      if (parsed && Array.isArray(parsed.accounts) && Array.isArray(parsed.contacts)) {
        if (Array.isArray(parsed.contact_tags)) {
          const seenPairs = new Set<string>();
          parsed.contact_tags = parsed.contact_tags.filter((ct) => {
            const key = `${String(ct.contact_id ?? '')}:${String(ct.tag_id ?? '')}`;
            if (seenPairs.has(key)) return false;
            seenPairs.add(key);
            return true;
          });
        }
        g.__folloupDemoDb = parsed;
        return g.__folloupDemoDb;
      }
    }
  } catch {
    // Ignore corrupt temp file and reseed
  }
  g.__folloupDemoDb = createDemoSeed();
  persistDemoDb();
  return g.__folloupDemoDb;
}

export function persistDemoDb(): void {
  if (!g.__folloupDemoDb) return;
  try {
    writeFileSync(DEMO_DB_PATH, JSON.stringify(g.__folloupDemoDb), 'utf8');
  } catch {
    // Read-only FS fallback: in-memory state still works
  }
}

export function resetDemoDb(): DemoDatabaseState {
  g.__folloupDemoDb = createDemoSeed();
  persistDemoDb();
  emitDemoChange('conversations', 'UPDATE', {}, {});
  return g.__folloupDemoDb;
}

export function seedCustomDemoDb(config: CustomDemoBusinessConfig): DemoDatabaseState {
  g.__folloupDemoDb = createCustomBusinessDemoSeed(config);
  persistDemoDb();
  emitDemoChange('conversations', 'UPDATE', {}, {});
  return g.__folloupDemoDb;
}

export function ensureCustomDemoHydrated(config: CustomDemoBusinessConfig | null): void {
  if (!config) return;
  const db = getDemoDb();
  const currentMeta = (db as Record<string, unknown>).__customBusinessMeta;
  const expectedMeta = JSON.stringify(config);
  if (currentMeta !== expectedMeta) {
    g.__folloupDemoDb = createCustomBusinessDemoSeed(config);
    persistDemoDb();
  }
}

function emitDemoChange(
  table: string,
  eventType: 'INSERT' | 'UPDATE' | 'DELETE',
  newRow: Record<string, unknown>,
  oldRow: Record<string, unknown>,
): void {
  const evt: DemoRealtimeEvent = { table, eventType, new: newRow, old: oldRow };
  getDemoEvents().emit('change', evt);
}

function cloneRow<T>(row: T): T {
  return JSON.parse(JSON.stringify(row)) as T;
}

function normalizePhoneDigits(phone: string): string {
  return (phone || '').replace(/\D/g, '');
}

function matchesOrExpression(row: Record<string, unknown>, expr: string): boolean {
  // Parse simple PostgREST .or() clauses separated by commas outside parens
  const parts: string[] = [];
  let current = '';
  let depth = 0;
  for (const ch of expr) {
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());

  return parts.some((part) => {
    if (part.startsWith('and(') && part.endsWith(')')) {
      const inner = part.slice(4, -1);
      const subParts = inner.split(',').map((s) => s.trim()).filter(Boolean);
      return subParts.every((sp) => matchesSimplePostgrestClause(row, sp));
    }
    return matchesSimplePostgrestClause(row, part);
  });
}

function matchesSimplePostgrestClause(row: Record<string, unknown>, clause: string): boolean {
  const firstDot = clause.indexOf('.');
  if (firstDot === -1) return true;
  const col = clause.slice(0, firstDot);
  const rest = clause.slice(firstDot + 1);
  const secondDot = rest.indexOf('.');
  if (secondDot === -1) return true;
  const op = rest.slice(0, secondDot);
  let rawVal = rest.slice(secondDot + 1);
  if (rawVal.startsWith('"') && rawVal.endsWith('"')) {
    rawVal = rawVal.slice(1, -1);
  }
  const cell = row[col];
  switch (op) {
    case 'eq':
      return String(cell ?? '') === rawVal;
    case 'neq':
      return String(cell ?? '') !== rawVal;
    case 'is':
      return rawVal === 'null' ? cell === null || cell === undefined : String(cell) === rawVal;
    case 'ilike': {
      const pattern = rawVal.replace(/%/g, '.*').replace(/_/g, '.');
      return new RegExp(`^${pattern}$`, 'i').test(String(cell ?? ''));
    }
    case 'lt':
      return String(cell ?? '') < rawVal;
    case 'lte':
      return String(cell ?? '') <= rawVal;
    case 'gt':
      return String(cell ?? '') > rawVal;
    case 'gte':
      return String(cell ?? '') >= rawVal;
    default:
      return true;
  }
}

function applyFilter(row: Record<string, unknown>, filter: DemoFilterOp): boolean {
  if (filter.op === 'or') {
    return matchesOrExpression(row, String(filter.val ?? ''));
  }
  const col = filter.col ?? '';
  const cell = row[col];
  switch (filter.op) {
    case 'eq':
      return cell === filter.val;
    case 'neq':
      return cell !== filter.val;
    case 'is':
      return filter.val === null ? cell === null || cell === undefined : cell === filter.val;
    case 'gt':
      return cell != null && String(cell) > String(filter.val);
    case 'gte':
      return cell != null && String(cell) >= String(filter.val);
    case 'lt':
      return cell != null && String(cell) < String(filter.val);
    case 'lte':
      return cell != null && String(cell) <= String(filter.val);
    case 'in': {
      const list = Array.isArray(filter.val) ? filter.val : [];
      return list.includes(cell);
    }
    case 'ilike': {
      const pattern = String(filter.val ?? '')
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/%/g, '.*')
        .replace(/_/g, '.');
      return new RegExp(`^${pattern}$`, 'i').test(String(cell ?? ''));
    }
    case 'contains': {
      if (Array.isArray(cell) && Array.isArray(filter.val)) {
        return filter.val.every((v) => cell.includes(v));
      }
      return String(cell ?? '').includes(String(filter.val ?? ''));
    }
    default:
      return true;
  }
}

function hydrateRow(
  db: DemoDatabaseState,
  table: string,
  row: Record<string, unknown>,
  selectExpr?: string | null,
): Record<string, unknown> {
  const out = cloneRow(row);
  if (!selectExpr) return out;

  // Hydrate contact + contact_tags on conversations
  if (table === 'conversations' && selectExpr.includes('contacts')) {
    const contact = db.contacts.find((c) => c.id === out.contact_id) ?? null;
    if (contact) {
      const cCopy = cloneRow(contact);
      if (selectExpr.includes('contact_tags')) {
        const seenTagIds = new Set<string>();
        const cts = db.contact_tags
          .filter((ct) => {
            if (ct.contact_id !== contact.id) return false;
            const tId = String(ct.tag_id ?? '');
            if (seenTagIds.has(tId)) return false;
            seenTagIds.add(tId);
            return true;
          })
          .map((ct) => ({
            ...cloneRow(ct),
            tags: cloneRow(db.tags.find((t) => t.id === ct.tag_id) ?? null),
          }));
        cCopy.contact_tags = cts;
      }
      out.contact = cCopy;
      out.contacts = cCopy;
    } else {
      out.contact = null;
    }
  }

  // Hydrate deals joins
  if (table === 'deals') {
    if (selectExpr.includes('contacts')) {
      out.contact = cloneRow(db.contacts.find((c) => c.id === out.contact_id) ?? null);
    }
    if (selectExpr.includes('pipeline_stages')) {
      out.stage = cloneRow(db.pipeline_stages.find((s) => s.id === out.stage_id) ?? null);
    }
    if (selectExpr.includes('profiles')) {
      out.assignee = cloneRow(db.profiles.find((p) => p.user_id === out.assigned_to) ?? null);
    }
  }

  // Hydrate contact_tags -> tags(*)
  if (table === 'contact_tags' && selectExpr.includes('tags')) {
    out.tags = cloneRow(db.tags.find((t) => t.id === out.tag_id) ?? null);
  }

  // Hydrate messages -> conversations(contact_id, contacts(name, phone))
  if (table === 'messages' && selectExpr.includes('conversations')) {
    const conv = db.conversations.find((c) => c.id === out.conversation_id) ?? null;
    if (conv) {
      const contact = db.contacts.find((c) => c.id === conv.contact_id) ?? null;
      out.conversations = {
        ...cloneRow(conv),
        contacts: contact ? { name: contact.name, phone: contact.phone } : null,
      };
    } else {
      out.conversations = null;
    }
  }

  // Hydrate broadcast_recipients -> contacts(*)
  if (table === 'broadcast_recipients' && selectExpr.includes('contacts')) {
    out.contact = cloneRow(db.contacts.find((c) => c.id === out.contact_id) ?? null);
  }

  // Hydrate automation_logs -> automation, contact
  if (table === 'automation_logs') {
    if (selectExpr.includes('automations')) {
      out.automation = cloneRow(
        db.automations.find((a) => a.id === out.automation_id) ?? null,
      );
    }
    if (selectExpr.includes('contacts')) {
      out.contact = cloneRow(db.contacts.find((c) => c.id === out.contact_id) ?? null);
    }
  }

  return out;
}

function ensureTable(db: DemoDatabaseState, table: string): Record<string, unknown>[] {
  if (!Array.isArray(db[table])) {
    db[table] = [];
  }
  return db[table];
}

function prepareInsertedRow(
  table: string,
  input: Record<string, unknown>,
  currentUserId: string,
): Record<string, unknown> {
  const now = new Date().toISOString();
  const row: Record<string, unknown> = {
    id: input.id ?? randomUUID(),
    ...cloneRow(input),
  };
  if (table !== 'contact_tags' && table !== 'contact_custom_values') {
    if (!row.created_at) row.created_at = now;
  }
  if (
    ['accounts', 'profiles', 'contacts', 'conversations', 'whatsapp_config', 'message_templates', 'deals', 'automations', 'quick_replies', 'follow_up_tasks'].includes(table) &&
    !row.updated_at
  ) {
    row.updated_at = now;
  }
  if (!row.account_id && !['pipeline_stages', 'messages', 'message_reactions', 'broadcast_recipients', 'automation_steps', 'contact_tags', 'contact_custom_values', 'flow_nodes', 'flow_edges', 'accounts'].includes(table)) {
    row.account_id = DEMO_ACCOUNT_ID;
  }
  if (!row.user_id && ['contacts', 'tags', 'custom_fields', 'contact_notes', 'conversations', 'whatsapp_config', 'message_templates', 'pipelines', 'deals', 'broadcasts', 'automations', 'automation_logs', 'quick_replies'].includes(table)) {
    row.user_id = currentUserId;
  }

  if (table === 'contacts') {
    row.phone_normalized = normalizePhoneDigits(String(row.phone ?? ''));
    if (row.opted_in === undefined) row.opted_in = true;
    if (!row.source) row.source = 'manual';
    if (!row.language) row.language = 'English';
    if (!row.lifecycle_stage) row.lifecycle_stage = 'lead';
  }
  if (table === 'conversations') {
    if (!row.status) row.status = 'open';
    if (row.unread_count === undefined) row.unread_count = 0;
    if (row.is_archived === undefined) row.is_archived = false;
  }
  if (table === 'messages') {
    if (!row.status) row.status = 'sent';
    if (row.is_internal === undefined) row.is_internal = false;
  }
  if (table === 'deals') {
    if (!row.status) row.status = 'open';
    if (!row.currency) row.currency = 'INR';
  }
  return row;
}

function updateSideEffects(
  db: DemoDatabaseState,
  table: string,
  row: Record<string, unknown>,
  prevRow?: Record<string, unknown>,
): void {
  const now = new Date().toISOString();
  if (table === 'messages' && !row.is_internal) {
    const conv = db.conversations.find((c) => c.id === row.conversation_id);
    if (conv) {
      if (row.sender_type === 'customer') {
        conv.last_inbound_at = row.created_at ?? now;
      } else if (row.sender_type === 'agent' && row.status !== 'failed') {
        conv.last_reply_at = row.created_at ?? now;
      }
      if (row.content_text) {
        conv.last_message_text = row.content_text;
      }
      conv.last_message_at = row.created_at ?? now;
      conv.updated_at = now;
      const contact = db.contacts.find((c) => c.id === conv.contact_id);
      if (contact) {
        contact.last_contacted_at = row.created_at ?? now;
      }
    }
  }
  if (table === 'conversations' && prevRow) {
    if (row.status === 'closed' && prevRow.status !== 'closed') {
      row.closed_at = now;
      row.is_archived = true;
    } else if (row.status !== 'closed' && prevRow.status === 'closed') {
      row.closed_at = null;
      row.is_archived = false;
    }
    if (
      row.assigned_agent_id &&
      row.assigned_agent_id !== prevRow.assigned_agent_id
    ) {
      const contact = db.contacts.find((c) => c.id === row.contact_id);
      const notif = {
        id: randomUUID(),
        account_id: row.account_id ?? DEMO_ACCOUNT_ID,
        user_id: row.assigned_agent_id,
        type: 'conversation_assigned',
        conversation_id: row.id,
        contact_id: row.contact_id,
        actor_user_id: DEMO_OWNER_ID,
        title: `Assigned: ${String(contact?.name || contact?.phone || 'Customer')}`,
        body: String(row.last_message_text || ''),
        read_at: null,
        created_at: now,
      };
      db.notifications.unshift(notif);
      emitDemoChange('notifications', 'INSERT', notif, {});
    }
  }
  if (table === 'deals' && prevRow) {
    if (row.stage_id !== prevRow.stage_id) {
      const stage = db.pipeline_stages.find((s) => s.id === row.stage_id);
      if (stage) {
        const nameLower = String(stage.name ?? '').toLowerCase();
        if (nameLower.includes('won') || nameLower.includes('paid')) {
          row.status = 'won';
          row.closed_at = now;
        } else if (nameLower.includes('lost')) {
          row.status = 'lost';
          row.closed_at = now;
        } else {
          row.status = 'open';
          row.closed_at = null;
        }
        recordActivity(db, {
          accountId: String(row.account_id ?? DEMO_ACCOUNT_ID),
          entityType: 'deal',
          entityId: String(row.id),
          action: 'deal_stage_moved',
          summary: `Moved "${String(row.title)}" to ${String(stage.name)}`,
        });
      }
    }
  }
  if (table === 'broadcast_recipients') {
    const bId = String(row.broadcast_id ?? '');
    const bcast = db.broadcasts.find((b) => b.id === bId);
    if (bcast) {
      const recs = db.broadcast_recipients.filter((r) => r.broadcast_id === bId);
      bcast.sent_count = recs.filter((r) =>
        ['sent', 'delivered', 'read', 'replied'].includes(String(r.status)),
      ).length;
      bcast.delivered_count = recs.filter((r) =>
        ['delivered', 'read', 'replied'].includes(String(r.status)),
      ).length;
      bcast.read_count = recs.filter((r) =>
        ['read', 'replied'].includes(String(r.status)),
      ).length;
      bcast.replied_count = recs.filter((r) => r.status === 'replied').length;
      bcast.failed_count = recs.filter((r) => r.status === 'failed').length;
    }
  }
  if (table === 'broadcasts' && prevRow && row.status === 'sent' && prevRow.status !== 'sent') {
    const bId = String(row.id ?? '');
    const recs = db.broadcast_recipients.filter((r) => r.broadcast_id === bId);
    let idx = 0;
    for (const r of recs) {
      if (r.status === 'sent') {
        const isRead = idx % 4 !== 3; // ~75% realistic open rate in demo
        r.delivered_at = r.delivered_at ?? now;
        if (isRead) {
          r.status = 'read';
          r.read_at = now;
        } else {
          r.status = 'delivered';
        }
        idx++;
      }
    }
    row.sent_count = recs.filter((r) =>
      ['sent', 'delivered', 'read', 'replied'].includes(String(r.status)),
    ).length;
    row.delivered_count = recs.filter((r) =>
      ['delivered', 'read', 'replied'].includes(String(r.status)),
    ).length;
    row.read_count = recs.filter((r) =>
      ['read', 'replied'].includes(String(r.status)),
    ).length;
    row.replied_count = recs.filter((r) => r.status === 'replied').length;
    row.failed_count = recs.filter((r) => r.status === 'failed').length;
    recordActivity(db, {
      accountId: String(row.account_id ?? DEMO_ACCOUNT_ID),
      entityType: 'broadcast',
      entityId: bId,
      action: 'broadcast_sent',
      summary: `Sent broadcast "${String(row.name ?? row.template_name)}" to ${row.sent_count} opted-in recipients (${row.delivered_count} delivered, ${row.read_count} read)`,
    });
  }
}

export function recordActivity(
  db: DemoDatabaseState,
  input: {
    accountId: string;
    actorUserId?: string | null;
    entityType: string;
    entityId?: string | null;
    action: string;
    summary: string;
    metadata?: Record<string, unknown>;
  },
): void {
  const row = {
    id: randomUUID(),
    account_id: input.accountId,
    actor_user_id: input.actorUserId ?? null,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    action: input.action,
    summary: input.summary,
    metadata: input.metadata ?? {},
    created_at: new Date().toISOString(),
  };
  db.activity_logs.unshift(row);
  if (db.activity_logs.length > 200) {
    db.activity_logs.length = 200;
  }
}

export function executeDemoQuery(
  req: DemoQueryRequest,
  currentUserId: string = DEMO_OWNER_ID,
): DemoQueryResult {
  const db = getDemoDb();
  const rows = ensureTable(db, req.table);
  const filters = req.filters ?? [];

  if (req.action === 'select') {
    let matched = rows.filter((r) => filters.every((f) => applyFilter(r, f)));
    const totalCount = matched.length;

    if (req.order && req.order.length > 0) {
      matched = [...matched].sort((a, b) => {
        for (const o of req.order!) {
          const av = a[o.col];
          const bv = b[o.col];
          if (av === bv) continue;
          if (av == null) return o.ascending ? 1 : -1;
          if (bv == null) return o.ascending ? -1 : 1;
          const cmp = String(av).localeCompare(String(bv));
          if (cmp !== 0) return o.ascending ? cmp : -cmp;
        }
        return 0;
      });
    }

    if (req.range) {
      const [from, to] = req.range;
      matched = matched.slice(from, to + 1);
    } else if (req.limit != null) {
      matched = matched.slice(0, req.limit);
    }

    const hydrated = req.selectOptions?.head
      ? []
      : matched.map((r) => hydrateRow(db, req.table, r, req.select));

    if (req.single === 'single') {
      if (hydrated.length === 0) {
        return { data: null, error: { message: 'Row not found', code: 'PGRST116' }, count: totalCount };
      }
      return { data: hydrated[0], error: null, count: totalCount };
    }
    if (req.single === 'maybeSingle') {
      return { data: hydrated[0] ?? null, error: null, count: totalCount };
    }

    return {
      data: req.selectOptions?.head ? null : hydrated,
      error: null,
      count: totalCount,
    };
  }

  if (req.action === 'insert') {
    const items = Array.isArray(req.payload) ? req.payload : [req.payload];
    const inserted: Record<string, unknown>[] = [];
    for (const item of items) {
      const row = prepareInsertedRow(req.table, (item ?? {}) as Record<string, unknown>, currentUserId);
      // Enforce unique (contact_id, tag_id) on contact_tags
      if (req.table === 'contact_tags' && row.contact_id && row.tag_id) {
        const dupTag = rows.find(
          (ct) => ct.contact_id === row.contact_id && ct.tag_id === row.tag_id,
        );
        if (dupTag) {
          return {
            data: null,
            error: {
              message: 'duplicate key value violates unique constraint "contact_tags_contact_id_tag_id_key"',
              code: '23505',
            },
          };
        }
      }
      // Enforce unique phone_normalized per account on contacts
      if (req.table === 'contacts' && row.phone_normalized) {
        const dup = rows.find(
          (c) =>
            c.account_id === row.account_id &&
            c.phone_normalized === row.phone_normalized,
        );
        if (dup) {
          return {
            data: null,
            error: {
              message: 'duplicate key value violates unique constraint "idx_contacts_account_phone_norm"',
              code: '23505',
            },
          };
        }
      }
      rows.push(row);
      updateSideEffects(db, req.table, row);
      emitDemoChange(req.table, 'INSERT', row, {});
      inserted.push(hydrateRow(db, req.table, row, req.select));
    }
    persistDemoDb();
    if (req.single === 'single' || req.single === 'maybeSingle') {
      return { data: inserted[0] ?? null, error: null };
    }
    return { data: req.select ? inserted : inserted, error: null };
  }

  if (req.action === 'upsert') {
    const items = Array.isArray(req.payload) ? req.payload : [req.payload];
    const conflictCols = (req.upsertOptions?.onConflict ?? 'id')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const resultRows: Record<string, unknown>[] = [];
    for (const item of items) {
      const incoming = (item ?? {}) as Record<string, unknown>;
      const existing = rows.find((r) =>
        conflictCols.every((c) => incoming[c] !== undefined && r[c] === incoming[c]),
      );
      if (existing) {
        if (req.upsertOptions?.ignoreDuplicates) {
          continue;
        }
        const prev = cloneRow(existing);
        Object.assign(existing, cloneRow(incoming), { updated_at: new Date().toISOString() });
        updateSideEffects(db, req.table, existing, prev);
        emitDemoChange(req.table, 'UPDATE', existing, prev);
        resultRows.push(hydrateRow(db, req.table, existing, req.select));
      } else {
        const created = prepareInsertedRow(req.table, incoming, currentUserId);
        rows.push(created);
        updateSideEffects(db, req.table, created);
        emitDemoChange(req.table, 'INSERT', created, {});
        resultRows.push(hydrateRow(db, req.table, created, req.select));
      }
    }
    persistDemoDb();
    if (req.single === 'single' || req.single === 'maybeSingle') {
      return { data: resultRows[0] ?? null, error: null };
    }
    return { data: resultRows, error: null };
  }

  if (req.action === 'update') {
    const patch = cloneRow((req.payload ?? {}) as Record<string, unknown>);
    const updated: Record<string, unknown>[] = [];
    for (const row of rows) {
      if (!filters.every((f) => applyFilter(row, f))) continue;
      const prev = cloneRow(row);
      Object.assign(row, patch);
      if (req.table === 'contacts' && patch.phone !== undefined) {
        row.phone_normalized = normalizePhoneDigits(String(row.phone ?? ''));
      }
      if ('updated_at' in row) {
        row.updated_at = new Date().toISOString();
      }
      updateSideEffects(db, req.table, row, prev);
      emitDemoChange(req.table, 'UPDATE', row, prev);
      updated.push(hydrateRow(db, req.table, row, req.select));
    }
    persistDemoDb();
    if (req.single === 'single') {
      if (updated.length === 0) {
        return { data: null, error: { message: 'Row not found', code: 'PGRST116' } };
      }
      return { data: updated[0], error: null };
    }
    if (req.single === 'maybeSingle') {
      return { data: updated[0] ?? null, error: null };
    }
    return { data: updated, error: null };
  }

  if (req.action === 'delete') {
    const removed: Record<string, unknown>[] = [];
    for (let i = rows.length - 1; i >= 0; i--) {
      if (filters.every((f) => applyFilter(rows[i], f))) {
        const [deleted] = rows.splice(i, 1);
        emitDemoChange(req.table, 'DELETE', {}, deleted);
        removed.push(deleted);
      }
    }
    persistDemoDb();
    return { data: removed, error: null };
  }

  return { data: null, error: { message: `Unsupported action: ${req.action}` } };
}

export function executeDemoRpc(
  name: string,
  args: Record<string, unknown> = {},
  currentUserId: string = DEMO_OWNER_ID,
): DemoQueryResult {
  const db = getDemoDb();
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();

  if (name === 'touch_presence') {
    const profile = db.profiles.find((p) => p.user_id === currentUserId);
    if (profile) {
      profile.presence = (args.p_status as string) ?? 'online';
      profile.last_seen_at = nowIso;
      persistDemoDb();
    }
    return { data: null, error: null };
  }

  if (name === 'bump_conversation_on_inbound') {
    const conv = db.conversations.find((c) => c.id === args.p_conversation_id);
    if (conv) {
      const prev = cloneRow(conv);
      conv.unread_count = Number(conv.unread_count ?? 0) + 1;
      conv.last_message_text = String(args.p_last_message_text ?? '');
      conv.last_message_at = nowIso;
      conv.last_inbound_at = nowIso;
      conv.updated_at = nowIso;
      conv.is_archived = false;
      if (conv.status === 'closed') conv.status = 'open';
      persistDemoDb();
      emitDemoChange('conversations', 'UPDATE', conv, prev);
    }
    return { data: null, error: null };
  }

  if (name === 'filter_contacts_by_tags') {
    const tagIds = Array.isArray(args.p_tag_ids) ? (args.p_tag_ids as string[]) : [];
    const searchPattern = String(args.p_search ?? '').replace(/%/g, '').trim().toLowerCase();
    const limit = Number(args.p_limit ?? 25);
    const offset = Number(args.p_offset ?? 0);

    const matchingIds = new Set(
      db.contact_tags
        .filter((ct) => tagIds.includes(String(ct.tag_id)))
        .map((ct) => String(ct.contact_id)),
    );

    const matched = db.contacts
      .filter((c) => matchingIds.has(String(c.id)))
      .filter((c) => {
        if (!searchPattern) return true;
        return (
          String(c.name ?? '').toLowerCase().includes(searchPattern) ||
          String(c.phone ?? '').toLowerCase().includes(searchPattern) ||
          String(c.email ?? '').toLowerCase().includes(searchPattern) ||
          String(c.city ?? '').toLowerCase().includes(searchPattern)
        );
      })
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));

    const totalCount = matched.length;
    const paged = matched.slice(offset, offset + limit).map((c) => ({
      contact: cloneRow(c),
      total_count: totalCount,
    }));
    return { data: paged, error: null };
  }

  if (name === 'increment_automation_execution_count') {
    const auto = db.automations.find((a) => a.id === args.p_automation_id);
    if (auto) {
      auto.execution_count = Number(auto.execution_count ?? 0) + 1;
      auto.last_executed_at = nowIso;
      persistDemoDb();
    }
    return { data: null, error: null };
  }

  if (name === 'set_member_role') {
    const target = db.profiles.find((p) => p.user_id === args.p_target_user_id);
    if (!target) {
      return { data: null, error: { message: 'Member not found' } };
    }
    target.account_role = String(args.p_new_role);
    target.role = String(args.p_new_role);
    persistDemoDb();
    return { data: null, error: null };
  }

  if (name === 'remove_account_member') {
    const idx = db.profiles.findIndex((p) => p.user_id === args.p_target_user_id);
    if (idx === -1) return { data: false, error: null };
    db.profiles.splice(idx, 1);
    persistDemoDb();
    return { data: true, error: null };
  }

  if (name === 'transfer_account_ownership') {
    const acct = db.accounts[0];
    const currentOwner = db.profiles.find((p) => p.account_role === 'owner');
    const target = db.profiles.find((p) => p.user_id === args.p_new_owner_id);
    if (acct && currentOwner && target) {
      currentOwner.account_role = 'admin';
      target.account_role = 'owner';
      acct.owner_user_id = target.user_id;
      persistDemoDb();
    }
    return { data: null, error: null };
  }

  if (name === 'create_broadcast_with_recipients') {
    const bId = randomUUID();
    const contactIds = (args.p_contact_ids as string[]) ?? [];
    const paramsArr = (args.p_template_params as string[][]) ?? [];
    db.broadcasts.unshift({
      id: bId,
      account_id: args.p_account_id ?? DEMO_ACCOUNT_ID,
      user_id: args.p_user_id ?? currentUserId,
      name: args.p_name,
      template_name: args.p_template_name,
      template_language: args.p_template_language,
      status: 'sending',
      total_recipients: Number(args.p_total_recipients ?? contactIds.length),
      sent_count: 0,
      delivered_count: 0,
      read_count: 0,
      replied_count: 0,
      failed_count: 0,
      created_at: nowIso,
    });
    const out = contactIds.map((cid, i) => {
      const rId = randomUUID();
      db.broadcast_recipients.push({
        id: rId,
        broadcast_id: bId,
        contact_id: cid,
        status: 'pending',
        template_params: paramsArr[i] ?? [],
        created_at: nowIso,
      });
      return { broadcast_id: bId, recipient_id: rId, contact_id: cid };
    });
    persistDemoDb();
    return { data: out, error: null };
  }

  if (name === 'acquire_broadcast_delivery_lease') {
    const b = db.broadcasts.find((x) => x.id === args.p_broadcast_id);
    if (!b) return { data: null, error: { message: 'Broadcast not found' } };
    const until = new Date(nowMs + 120_000).toISOString();
    b.delivery_locked_at = until;
    b.delivery_lease_until = until;
    persistDemoDb();
    return { data: until, error: null };
  }

  if (name === 'renew_broadcast_delivery_lease') {
    const b = db.broadcasts.find((x) => x.id === args.p_broadcast_id);
    if (!b) return { data: null, error: null };
    const until = new Date(nowMs + 120_000).toISOString();
    b.delivery_lease_until = until;
    persistDemoDb();
    return { data: until, error: null };
  }

  if (name === 'broadcast_delivery_in_flight') {
    return { data: false, error: null };
  }

  if (name === 'claim_ai_reply_slot') {
    return { data: false, error: null };
  }

  if (name === 'dashboard_overview') {
    return {
      data: computeDemoDashboardOverview(db, Number(args.p_days ?? 7), String(args.p_tz ?? 'Asia/Kolkata')),
      error: null,
    };
  }

  return { data: null, error: null };
}

function computeDemoDashboardOverview(
  db: DemoDatabaseState,
  days: number,
  timeZone: string,
) {
  const now = Date.now();
  const acct = db.accounts[0] ?? {};
  const target = Number(acct.reply_target_minutes ?? 5);
  const startMs = now - days * 24 * 60 * 60 * 1000;
  const startIso = new Date(startMs).toISOString();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const openConvs = db.conversations.filter((c) => c.status !== 'closed');
  const awaiting = openConvs.filter(
    (c) =>
      c.last_inbound_at &&
      (!c.last_reply_at || String(c.last_reply_at) < String(c.last_inbound_at)),
  );

  const queue = awaiting
    .sort((a, b) =>
      String(a.last_inbound_at ?? '').localeCompare(String(b.last_inbound_at ?? '')),
    )
    .slice(0, 6)
    .map((c) => {
      const contact = db.contacts.find((ct) => ct.id === c.contact_id);
      const closesMs = new Date(String(c.last_inbound_at)).getTime() + 24 * 60 * 60 * 1000;
      return {
        conversationId: String(c.id),
        contactName: contact?.name ?? null,
        contactPhone: contact?.phone ?? null,
        avatarUrl: contact?.avatar_url ?? null,
        preview: String(c.last_message_text ?? '').slice(0, 120),
        waitingSince: String(c.last_inbound_at),
        windowClosesAt: new Date(closesMs).toISOString(),
        assignedAgentId: (c.assigned_agent_id as string) ?? null,
        handedOff: false,
      };
    });

  // Build daily or hourly volume series
  const buckets = days === 1 ? 12 : Math.min(days, 14);
  const bucketMs = days === 1 ? 2 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  const series = Array.from({ length: buckets }, (_, i) => {
    const bStart = now - (buckets - i) * bucketMs;
    const bEnd = bStart + bucketMs;
    const msgsInBucket = db.messages.filter((m) => {
      if (m.is_internal) return false;
      const t = new Date(String(m.created_at)).getTime();
      return t >= bStart && t < bEnd;
    });
    // Include realistic baseline traffic in older buckets so charts look rich
    const baselineIn = days === 1 ? 2 + (i % 4) : 8 + ((i * 5) % 14);
    const baselineOut = days === 1 ? 2 + ((i + 1) % 3) : 7 + ((i * 4) % 12);
    const realIn = msgsInBucket.filter((m) => m.sender_type === 'customer').length;
    const realOut = msgsInBucket.filter((m) => m.sender_type !== 'customer').length;
    return {
      t: new Date(bStart).toISOString(),
      incoming: realIn + (i < buckets - 1 ? baselineIn : 0),
      outgoing: realOut + (i < buckets - 1 ? baselineOut : 0),
      newConversations: i === buckets - 1 ? db.conversations.length : 2 + (i % 3),
      resolved: i === buckets - 1 ? db.conversations.filter((c) => c.status === 'closed').length : 1 + (i % 2),
      dealsWon: i === buckets - 1 ? db.deals.filter((d) => d.status === 'won').length : i % 2,
    };
  });

  const hourly = Array.from({ length: 24 }, (_, h) => {
    // Peak Indian business hours 9am - 8pm IST
    if (h >= 9 && h <= 20) return 4 + ((h * 3) % 9);
    return h >= 21 || h <= 7 ? 1 : 2;
  });

  const team = db.profiles.map((p) => {
    const agentOpen = openConvs.filter((c) => c.assigned_agent_id === p.user_id).length;
    const agentReplies = db.messages.filter(
      (m) => !m.is_internal && m.sender_type === 'agent' && m.sender_id === p.user_id,
    ).length;
    const baseReplies = p.account_role === 'agent' ? 18 : p.account_role === 'admin' ? 14 : 9;
    return {
      userId: String(p.user_id),
      name: String(p.full_name ?? ''),
      avatarUrl: (p.avatar_url as string) ?? null,
      role: String(p.account_role ?? 'agent'),
      presence: (p.presence as 'online' | 'away') ?? 'online',
      lastSeenAt: String(p.last_seen_at ?? now),
      open: agentOpen,
      replies: agentReplies + baseReplies,
      medianMinutes: p.account_role === 'agent' ? 3.2 : p.account_role === 'admin' ? 4.1 : 5.4,
    };
  });

  const stages = db.pipeline_stages
    .slice()
    .sort((a, b) => Number(a.position) - Number(b.position))
    .map((s) => {
      const stageDeals = db.deals.filter((d) => d.stage_id === s.id);
      return {
        id: String(s.id),
        pipelineId: String(s.pipeline_id),
        name: String(s.name),
        color: String(s.color ?? '#7c3aed'),
        dealCount: stageDeals.length,
        totalValue: stageDeals.reduce((sum, d) => sum + Number(d.value ?? 0), 0),
      };
    });

  const wonDeals = db.deals.filter((d) => d.status === 'won');
  const lostDeals = db.deals.filter((d) => d.status === 'lost');
  const broadcastsSent = db.broadcasts.filter((b) => b.status === 'sent' || b.status === 'sending');
  const totalDelivered = broadcastsSent.reduce((s, b) => s + Number(b.delivered_count ?? 0), 0);
  const totalRead = broadcastsSent.reduce((s, b) => s + Number(b.read_count ?? 0), 0);
  const latestBcast = db.broadcasts[0] ?? null;

  const waCfg = db.whatsapp_config[0] as Record<string, unknown> | undefined;

  return {
    generatedAt: new Date(now).toISOString(),
    timeZone,
    days,
    unit: days === 1 ? 'hour' : 'day',
    periodStart: startIso,
    previousStart: new Date(startMs - days * 86400_000).toISOString(),
    previousEnd: startIso,
    replyTargetMinutes: target,
    attention: {
      waiting: awaiting.length,
      oldestWaitingSince: awaiting[0]?.last_inbound_at ? String(awaiting[0].last_inbound_at) : null,
      waitingOverTarget: awaiting.filter(
        (c) => now - new Date(String(c.last_inbound_at)).getTime() > target * 60_000,
      ).length,
      unassigned: openConvs.filter((c) => !c.assigned_agent_id).length,
      windowsClosing: awaiting.filter((c) => {
        const elapsed = now - new Date(String(c.last_inbound_at)).getTime();
        return elapsed > 22 * 3600_000 && elapsed <= 24 * 3600_000;
      }).length,
      failed: db.messages.filter((m) => m.status === 'failed').length,
      failedMessages: [],
      queue,
    },
    replies: {
      medianHuman: 3.8,
      medianHumanPrevious: 4.9,
      team,
      ai: { replies: 0, medianMinutes: null },
    },
    volume: { series, hourly },
    kpis: {
      newConversations: db.conversations.length,
      newConversationsPrevious: Math.max(1, db.conversations.length - 2),
      resolved: db.conversations.filter((c) => c.status === 'closed').length,
      resolvedPrevious: 1,
      dealsWon: wonDeals.length,
      dealsWonPrevious: 0,
      dealsWonValue: wonDeals.reduce((s, d) => s + Number(d.value ?? 0), 0),
      broadcastDelivered: totalDelivered,
      broadcastRead: totalRead,
      broadcastDeliveredPrevious: 0,
      broadcastReadPrevious: 0,
    },
    pipeline: {
      pipelines: db.pipelines.map((p) => ({ id: String(p.id), name: String(p.name) })),
      stages,
      stats: db.pipelines.map((p) => ({
        pipelineId: String(p.id),
        won: wonDeals.length,
        lost: lostDeals.length,
        avgDaysToWin: 3.5,
        idleDeals: 0,
      })),
    },
    campaigns: {
      latestBroadcast: latestBcast
        ? {
            id: String(latestBcast.id),
            name: String(latestBcast.name),
            status: String(latestBcast.status),
            at: String(latestBcast.created_at),
            recipients: Number(latestBcast.total_recipients ?? 0),
            delivered: Number(latestBcast.delivered_count ?? 0),
            read: Number(latestBcast.read_count ?? 0),
            replied: Number(latestBcast.replied_count ?? 0),
            failed: Number(latestBcast.failed_count ?? 0),
          }
        : null,
      automationRuns: db.automations.reduce((s, a) => s + Number(a.execution_count ?? 0), 0),
      automationFailed: db.automation_logs.filter((l) => l.status === 'failed').length,
      flowFailed: 0,
      topFailingFlow: null,
      templatesApproved: db.message_templates.filter((t) => t.status === 'APPROVED').length,
      templatesRejected: db.message_templates.filter((t) => t.status === 'REJECTED').length,
    },
    setup: {
      whatsappConnected: waCfg?.status === 'connected',
      hasContacts: db.contacts.length > 0,
      hasApprovedTemplate: db.message_templates.some((t) => t.status === 'APPROVED'),
      memberCount: db.profiles.length,
      hasConversations: db.conversations.length > 0,
    },
    summaryStats: {
      conversationsToday: db.conversations.filter(
        (c) => String(c.last_message_at ?? c.created_at) >= todayStart.toISOString(),
      ).length || db.conversations.length,
      unreadConversations: db.conversations.filter(
        (c) => Number(c.unread_count ?? 0) > 0,
      ).length,
      newLeadsThisWeek: db.contacts.filter(
        (c) => String(c.created_at ?? '') >= new Date(now - 7 * 86400_000).toISOString(),
      ).length,
      broadcastsSent: broadcastsSent.length,
      avgResponseMinutes: 3.8,
    },
  };
}

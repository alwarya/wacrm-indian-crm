import { describe, expect, it, vi } from 'vitest';
import {
  coexistenceContentType,
  coexistenceTimestamp,
  handleCoexistenceChange,
  historyStatus,
  isCoexistenceField,
  isFromBusiness,
  placeholderText,
  type CoexistenceDeps,
} from './coexistence';

const BIZ = '919876500000';
const PNID = '111';

/**
 * Minimal fake of the supabase calls the handlers make:
 * messages.upsert(...).select() / plain upsert, conversations.update().eq().
 */
function fakeDb() {
  const upserts: Array<{ rows: unknown; opts: unknown }> = [];
  const convUpdates: Array<{ patch: Record<string, unknown>; id: unknown }> = [];
  const db = {
    from(table: string) {
      if (table === 'messages') {
        return {
          upsert(rows: unknown, opts: unknown) {
            upserts.push({ rows, opts });
            const result = { data: [{ id: 'm1' }], error: null };
            return Object.assign(Promise.resolve(result), {
              select: () => Promise.resolve(result),
            });
          },
        };
      }
      if (table === 'conversations') {
        return {
          update(patch: Record<string, unknown>) {
            return {
              eq: (_col: string, id: unknown) => {
                convUpdates.push({ patch, id });
                return Promise.resolve({ error: null });
              },
            };
          },
        };
      }
      throw new Error(`unexpected table ${table}`);
    },
  };
  return { db, upserts, convUpdates };
}

function makeDeps(overrides: Partial<CoexistenceDeps> = {}) {
  const { db, upserts, convUpdates } = fakeDb();
  const deps: CoexistenceDeps = {
    db,
    resolveConfig: vi.fn(async () => ({
      accountId: 'acct',
      userId: 'owner',
      accessToken: 'tok',
      mirrorMedia: true,
    })),
    findOrCreateContact: vi.fn(async (_a, _u, identity) => ({
      contact: { id: `c-${identity.phone || identity.waUserId}` },
      wasCreated: true,
    })),
    findOrCreateConversation: vi.fn(async (_a, _u, contactId) => ({
      conversation: { id: `conv-${contactId}`, last_message_at: null },
      created: true,
    })),
    parseContent: vi.fn(async (m) => ({
      contentText: m.text?.body ?? null,
      mediaUrl: null,
      mediaType: null,
    })),
    ...overrides,
  };
  return { deps, upserts, convUpdates };
}

const metadata = { display_phone_number: BIZ, phone_number_id: PNID };

describe('helpers', () => {
  it('recognises the three coexistence fields only', () => {
    expect(isCoexistenceField('smb_message_echoes')).toBe(true);
    expect(isCoexistenceField('smb_app_state_sync')).toBe(true);
    expect(isCoexistenceField('history')).toBe(true);
    expect(isCoexistenceField('messages')).toBe(false);
    expect(isCoexistenceField(undefined)).toBe(false);
  });

  it('maps content types onto what the messages table allows', () => {
    expect(coexistenceContentType('text')).toBe('text');
    expect(coexistenceContentType('image')).toBe('image');
    expect(coexistenceContentType('sticker')).toBe('image');
    expect(coexistenceContentType('media_placeholder')).toBe('text');
    expect(coexistenceContentType(undefined)).toBe('text');
  });

  it('maps history statuses for each side', () => {
    expect(historyStatus('read', true)).toBe('read');
    expect(historyStatus('played', false)).toBe('read');
    expect(historyStatus('error', true)).toBe('failed');
    expect(historyStatus('error', false)).toBe('delivered');
    expect(historyStatus('pending', true)).toBe('sent');
    expect(historyStatus(undefined, false)).toBe('delivered');
  });

  it('tells business-sent messages apart', () => {
    expect(isFromBusiness({ from: BIZ }, `+${BIZ}`)).toBe(true);
    expect(isFromBusiness({ from: '919811111111' }, BIZ)).toBe(false);
    expect(isFromBusiness({ from: BIZ, to: '919811111111' }, undefined)).toBe(true);
  });

  it('parses timestamps and placeholder text', () => {
    expect(coexistenceTimestamp('1700255121')).toBe('2023-11-17T21:05:21.000Z');
    expect(coexistenceTimestamp('nope')).toBeNull();
    expect(placeholderText({ type: 'text', text: { body: 'hi' } })).toBe('hi');
    expect(placeholderText({ type: 'media_placeholder' })).toBe('[Media]');
    expect(placeholderText({ type: 'image', image: { caption: 'cake' } })).toBe('cake');
  });
});

describe('smb_message_echoes', () => {
  it('stores a phone-sent message as an outbound agent message, without unread', async () => {
    const { deps, upserts, convUpdates } = makeDeps();
    await handleCoexistenceChange(
      'smb_message_echoes',
      {
        messaging_product: 'whatsapp',
        metadata,
        message_echoes: [
          {
            from: BIZ,
            to: '919811111111',
            id: 'wamid.ECHO',
            timestamp: '1700255121',
            type: 'text',
            text: { body: 'Your order is ready' },
          },
        ],
      },
      deps,
    );

    expect(deps.findOrCreateContact).toHaveBeenCalledWith(
      'acct',
      'owner',
      expect.objectContaining({ phone: '919811111111' }),
    );
    expect(upserts).toHaveLength(1);
    expect(upserts[0].rows).toMatchObject({
      conversation_id: 'conv-c-919811111111',
      sender_type: 'agent',
      content_type: 'text',
      content_text: 'Your order is ready',
      message_id: 'wamid.ECHO',
      status: 'sent',
      created_at: '2023-11-17T21:05:21.000Z',
    });
    expect(upserts[0].opts).toMatchObject({ onConflict: 'conversation_id,message_id', ignoreDuplicates: true });
    expect(convUpdates[0].patch).toMatchObject({ last_message_text: 'Your order is ready' });
    expect(convUpdates[0].patch).not.toHaveProperty('unread_count');
  });

  it('falls back to text when a photo has no fetched file', async () => {
    const { deps, upserts } = makeDeps();
    await handleCoexistenceChange(
      'smb_message_echoes',
      {
        metadata,
        message_echoes: [
          { from: BIZ, to: '919811111111', id: 'wamid.IMG', timestamp: '1700255121', type: 'image', image: { id: 'media1' } },
        ],
      },
      deps,
    );
    expect(upserts[0].rows).toMatchObject({ content_type: 'text', content_text: '[Media]' });
  });

  it('does nothing for a number no account owns', async () => {
    const { deps, upserts } = makeDeps({ resolveConfig: vi.fn(async () => null) });
    await handleCoexistenceChange(
      'smb_message_echoes',
      { metadata, message_echoes: [{ to: '919811111111', id: 'x', type: 'text' }] },
      deps,
    );
    expect(upserts).toHaveLength(0);
  });
});

describe('smb_app_state_sync', () => {
  it('creates contacts on add and ignores remove', async () => {
    const { deps } = makeDeps();
    await handleCoexistenceChange(
      'smb_app_state_sync',
      {
        metadata,
        state_sync: [
          { type: 'contact', action: 'add', contact: { full_name: 'Ravi Patil', phone_number: '919822222222' } },
          { type: 'contact', action: 'remove', contact: { phone_number: '919833333333' } },
        ],
      },
      deps,
    );
    expect(deps.findOrCreateContact).toHaveBeenCalledTimes(1);
    expect(deps.findOrCreateContact).toHaveBeenCalledWith(
      'acct',
      'owner',
      expect.objectContaining({ phone: '919822222222', name: 'Ravi Patil' }),
    );
  });
});

describe('history', () => {
  it('stores both sides of a past chat in one batch, as read history', async () => {
    const { deps, upserts, convUpdates } = makeDeps();
    await handleCoexistenceChange(
      'history',
      {
        metadata,
        history: [
          {
            metadata: { phase: 0, chunk_order: 1, progress: 55 },
            threads: [
              {
                id: '919844444444',
                messages: [
                  { from: BIZ, id: 'h1', timestamp: '1700000000', type: 'text', text: { body: 'Here is the price list' }, history_context: { status: 'read' } },
                  { from: '919844444444', id: 'h2', timestamp: '1700000100', type: 'text', text: { body: 'Thanks!' }, history_context: { status: 'read' } },
                  { from: BIZ, id: 'h3', timestamp: '1700000050', type: 'media_placeholder', history_context: { status: 'played' } },
                ],
              },
            ],
          },
        ],
      },
      deps,
    );
    expect(upserts).toHaveLength(1);
    const rows = upserts[0].rows as Array<Record<string, unknown>>;
    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({ sender_type: 'agent', content_text: 'Here is the price list', status: 'read' });
    expect(rows[1]).toMatchObject({ sender_type: 'customer', content_text: 'Thanks!', status: 'read' });
    expect(rows[2]).toMatchObject({ sender_type: 'agent', content_type: 'text', content_text: '[Media]' });
    // The newest message becomes the conversation preview.
    expect(convUpdates[0].patch).toMatchObject({
      last_message_text: 'Thanks!',
      last_message_at: new Date(1700000100 * 1000).toISOString(),
    });
  });

  it('does not move a newer conversation preview backwards', async () => {
    const { deps, convUpdates } = makeDeps({
      findOrCreateConversation: vi.fn(async () => ({
        conversation: { id: 'conv', last_message_at: '2026-12-16T00:00:00.000Z' },
        created: false,
      })),
    });
    await handleCoexistenceChange(
      'history',
      {
        metadata,
        history: [{ threads: [{ id: '919844444444', messages: [{ from: '919844444444', id: 'old', timestamp: '1700000000', type: 'text', text: { body: 'old' } }] }] }],
      },
      deps,
    );
    expect(convUpdates).toHaveLength(0);
  });

  it('skips a declined history share without throwing', async () => {
    const { deps, upserts } = makeDeps();
    await expect(
      handleCoexistenceChange(
        'history',
        { metadata, history: [{ errors: [{ code: 2593109, title: 'History sync is turned off' }] }] },
        deps,
      ),
    ).resolves.toBeUndefined();
    expect(upserts).toHaveLength(0);
  });
});

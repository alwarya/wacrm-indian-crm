import { describe, expect, it, vi } from 'vitest';
import {
  applyLeadSource,
  buildWaLink,
  extractSourceCodes,
  referralToSource,
  slugifyCode,
  uniqueCode,
} from './lead-source';

describe('slugifyCode / uniqueCode', () => {
  it('makes valid lowercase codes', () => {
    expect(slugifyCode('Diwali Poster!')).toBe('diwali-poster');
    expect(slugifyCode('  --Insta Bio--  ')).toBe('insta-bio');
    expect(slugifyCode('दिवाली')).toBe('source');
    expect(slugifyCode('a'.repeat(50))).toHaveLength(30);
    expect(slugifyCode('Shop QR 2')).toMatch(/^[a-z0-9][a-z0-9_-]{1,29}$/);
  });

  it('avoids collisions', () => {
    expect(uniqueCode('Diwali', ['diwali'])).toBe('diwali-2');
    expect(uniqueCode('Diwali', ['diwali', 'diwali-2'])).toBe('diwali-3');
    expect(uniqueCode('Diwali', [])).toBe('diwali');
    expect(uniqueCode('x'.repeat(40), ['x'.repeat(30)])).toHaveLength(30);
  });
});

describe('extractSourceCodes', () => {
  it('finds #tags in order, lower-cased', () => {
    expect(extractSourceCodes('Hi, mujhe jaankari chahiye 🙏 #Diwali')).toEqual(['diwali']);
    expect(extractSourceCodes('#a1 hello #shop-qr_2')).toEqual(['a1', 'shop-qr_2']);
  });
  it('ignores non-tags', () => {
    expect(extractSourceCodes('price is 5#6 ok')).toEqual([]);
    expect(extractSourceCodes('#x')).toEqual([]);
    expect(extractSourceCodes(null)).toEqual([]);
    expect(extractSourceCodes('')).toEqual([]);
  });
});

describe('referralToSource', () => {
  it('labels ads and posts', () => {
    expect(referralToSource({ source_type: 'ad', headline: 'Diwali Sale 30% off' })).toEqual({
      code: 'meta_ad',
      label: 'Meta Ad: Diwali Sale 30% off',
    });
    expect(referralToSource({ source_type: 'post' })).toEqual({
      code: 'meta_post',
      label: 'Meta Post',
    });
    expect(referralToSource(undefined)).toBeNull();
  });
});

describe('buildWaLink', () => {
  it('builds a wa.me link with the tag in the prefilled text', () => {
    const link = buildWaLink('+91 98230 11223', 'diwali')!;
    expect(link.startsWith('https://wa.me/919823011223?text=')).toBe(true);
    expect(decodeURIComponent(link.split('text=')[1])).toBe('Hi, mujhe jaankari chahiye 🙏 #diwali');
  });
  it('assumes +91 for bare 10-digit numbers and rejects junk', () => {
    expect(buildWaLink('98230 11223', 'x1')).toContain('wa.me/919823011223');
    expect(buildWaLink('', 'x1')).toBeNull();
    expect(buildWaLink('123', 'x1')).toBeNull();
    expect(buildWaLink(null, 'x1')).toBeNull();
  });
});

function fakeDb(sources: Array<{ code: string; label: string }>, updateError: unknown = null) {
  const updates: Array<Record<string, unknown>> = [];
  const db = {
    from: vi.fn((table: string) => {
      if (table === 'lead_sources') {
        return {
          select: () => ({
            eq: () => ({
              in: async (_c: string, codes: string[]) => ({
                data: sources.filter((s) => codes.includes(s.code)),
                error: null,
              }),
            }),
          }),
        };
      }
      return {
        update: (patch: Record<string, unknown>) => {
          updates.push(patch);
          return { eq: () => ({ eq: async () => ({ error: updateError }) }) };
        },
      };
    }),
  };
  return { db, updates };
}

describe('applyLeadSource', () => {
  const sources = [{ code: 'diwali', label: 'Diwali Poster' }];

  it('tags a contact from a known #code', async () => {
    const { db, updates } = fakeDb(sources);
    const contact = { id: 'c1' };
    const res = await applyLeadSource(db, 'acc', contact, { text: 'Hi #diwali' });
    expect(res).toEqual({ code: 'diwali', label: 'Diwali Poster' });
    expect(updates).toEqual([{ lead_source: 'Diwali Poster', lead_source_code: 'diwali' }]);
    expect(contact).toMatchObject({ lead_source_code: 'diwali' });
  });

  it('ignores unknown codes', async () => {
    const { db, updates } = fakeDb(sources);
    expect(await applyLeadSource(db, 'acc', { id: 'c1' }, { text: 'Hi #nope' })).toBeNull();
    expect(updates).toHaveLength(0);
  });

  it('is first-touch: never overwrites an existing source', async () => {
    const { db, updates } = fakeDb(sources);
    const res = await applyLeadSource(
      db,
      'acc',
      { id: 'c1', lead_source_code: 'insta' },
      { text: 'Hi #diwali' }
    );
    expect(res).toBeNull();
    expect(updates).toHaveLength(0);
    expect(db.from).not.toHaveBeenCalled();
  });

  it('falls back to a Meta ad referral, and prefers a #code over it', async () => {
    const a = fakeDb(sources);
    expect(
      await applyLeadSource(a.db, 'acc', { id: 'c1' }, { text: 'hello', referral: { source_type: 'ad', headline: 'Sale' } })
    ).toEqual({ code: 'meta_ad', label: 'Meta Ad: Sale' });
    const b = fakeDb(sources);
    expect(
      await applyLeadSource(b.db, 'acc', { id: 'c2' }, { text: '#diwali', referral: { source_type: 'ad' } })
    ).toMatchObject({ code: 'diwali' });
  });

  it('never throws, even if the database errors', async () => {
    const { db } = fakeDb(sources, { message: 'column does not exist' });
    expect(await applyLeadSource(db, 'acc', { id: 'c1' }, { text: '#diwali' })).toBeNull();
    const boom = { from: () => { throw new Error('boom'); } };
    expect(await applyLeadSource(boom, 'acc', { id: 'c1' }, { text: '#diwali' })).toBeNull();
  });
});

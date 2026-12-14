import { describe, expect, it } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';
import {
  LEGACY_COOKIE_RENAMES,
  LEGACY_STORAGE_MIGRATION_SCRIPT,
  applyLegacyCookieRenames,
  migrateLegacyCookies,
} from './legacy-names';
import { LOCALE_COOKIE } from '@/i18n/locales';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  DEMO_COOKIE_NAME,
  DEMO_USER_COOKIE_NAME,
} from '@/lib/demo/mode';

class FakeStorage {
  map = new Map<string, string>();
  get length() { return this.map.size; }
  key(i: number) { return [...this.map.keys()][i] ?? null; }
  getItem(k: string) { return this.map.has(k) ? this.map.get(k)! : null; }
  setItem(k: string, v: string) { this.map.set(k, String(v)); }
  removeItem(k: string) { this.map.delete(k); }
}

function runScript(local: FakeStorage, session: FakeStorage) {
  new Function('window', LEGACY_STORAGE_MIGRATION_SCRIPT)({
    localStorage: local,
    sessionStorage: session,
  });
}

describe('legacy cookie renames', () => {
  it('targets the cookie names the app now uses', () => {
    const targets = LEGACY_COOKIE_RENAMES.map((r) => r.to);
    expect(targets).toEqual(
      expect.arrayContaining([
        LOCALE_COOKIE,
        DEMO_COOKIE_NAME,
        DEMO_USER_COOKIE_NAME,
        DEMO_BUSINESS_COOKIE_NAME,
        'folloup_demo_ai',
      ]),
    );
  });

  it('moves an old cookie to the new name on the request and response', () => {
    const req = new NextRequest('https://x.test/inbox', {
      headers: { cookie: 'wacrm_locale=hi; wacrm_demo_mode=1; other=1' },
    });
    const renames = migrateLegacyCookies(req);
    expect(req.cookies.get('folloup_locale')?.value).toBe('hi');
    expect(req.cookies.get('folloup_demo_mode')?.value).toBe('1');
    expect(req.cookies.has('wacrm_locale')).toBe(false);

    const res = applyLegacyCookieRenames(NextResponse.next(), renames, req);
    expect(res.cookies.get('folloup_locale')?.value).toBe('hi');
    expect(res.cookies.get('wacrm_locale')?.value).toBe('');
  });

  it('keeps a new cookie that already exists', () => {
    const req = new NextRequest('https://x.test/', {
      headers: { cookie: 'wacrm_locale=hi; folloup_locale=mr' },
    });
    migrateLegacyCookies(req);
    expect(req.cookies.get('folloup_locale')?.value).toBe('mr');
  });

  it('does nothing when there are no old cookies', () => {
    const req = new NextRequest('https://x.test/', { headers: { cookie: 'a=1' } });
    expect(migrateLegacyCookies(req)).toEqual([]);
  });
});

describe('legacy storage migration script', () => {
  it('renames wacrm keys in both storages and leaves others alone', () => {
    const local = new FakeStorage();
    const session = new FakeStorage();
    local.setItem('wacrm.mode', 'dark');
    local.setItem('wacrm:inbox:contact-panel-open', 'false');
    local.setItem('wacrm_10am_reminder_a_2026-12-14', '1');
    local.setItem('unrelated', 'x');
    session.setItem('wacrm.free-plan-banner.dismissed', '1');
    runScript(local, session);
    expect(Object.fromEntries(local.map)).toEqual({
      'folloup.mode': 'dark',
      'folloup:inbox:contact-panel-open': 'false',
      'folloup_10am_reminder_a_2026-12-14': '1',
      unrelated: 'x',
    });
    expect(session.getItem('folloup.free-plan-banner.dismissed')).toBe('1');
  });

  it('does not overwrite a value already stored under the new key', () => {
    const local = new FakeStorage();
    local.setItem('wacrm.mode', 'dark');
    local.setItem('folloup.mode', 'light');
    runScript(local, new FakeStorage());
    expect(local.getItem('folloup.mode')).toBe('light');
    expect(local.getItem('wacrm.mode')).toBeNull();
  });
});

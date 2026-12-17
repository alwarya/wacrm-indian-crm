import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildSignupDialogUrl,
  checkSignupState,
  embeddedSignupEnv,
  embeddedSignupRedirectUri,
  exchangeSignupCode,
  isSignupOutcome,
  newRegistrationPin,
  newSignupState,
  inspectSignupToken,
  parseSignupMode,
  tokenExpiryIso,
  tokenExpiryState,
  stateCookieValue,
  wabaIdsFromScopes,
} from './embedded-signup';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

describe('embeddedSignupEnv', () => {
  it('needs app id, secret and config id', () => {
    expect(embeddedSignupEnv({ META_APP_ID: '1', META_APP_SECRET: 's' })).toBeNull();
    expect(
      embeddedSignupEnv({ META_APP_ID: '1', META_APP_SECRET: 's', META_ES_CONFIG_ID: ' 9 ' }),
    ).toEqual({ appId: '1', appSecret: 's', configId: '9' });
  });
});

describe('redirect uri', () => {
  it('prefers the site url and drops trailing slashes', () => {
    expect(embeddedSignupRedirectUri('https://x.vercel.app', 'https://folloup.in/')).toBe(
      'https://folloup.in/api/whatsapp/embedded-signup/callback',
    );
    expect(embeddedSignupRedirectUri('http://localhost:3000')).toBe(
      'http://localhost:3000/api/whatsapp/embedded-signup/callback',
    );
  });
});

describe('state', () => {
  it('accepts only the matching state for the same account', () => {
    const s = newSignupState();
    const cookie = stateCookieValue(s, 'acct-1');
    expect(checkSignupState({ cookie, state: s, accountId: 'acct-1' })).toBe(true);
    expect(checkSignupState({ cookie, state: s, accountId: 'acct-2' })).toBe(false);
    expect(checkSignupState({ cookie, state: newSignupState(), accountId: 'acct-1' })).toBe(false);
    expect(checkSignupState({ cookie: undefined, state: s, accountId: 'acct-1' })).toBe(false);
    expect(checkSignupState({ cookie, state: null, accountId: 'acct-1' })).toBe(false);
  });
});

describe('buildSignupDialogUrl', () => {
  it('carries config, redirect and state', () => {
    const u = new URL(
      buildSignupDialogUrl({ appId: 'A', configId: 'C', redirectUri: 'https://r/cb', state: 'S' }),
    );
    expect(u.hostname).toBe('www.facebook.com');
    expect(u.searchParams.get('client_id')).toBe('A');
    expect(u.searchParams.get('config_id')).toBe('C');
    expect(u.searchParams.get('redirect_uri')).toBe('https://r/cb');
    expect(u.searchParams.get('state')).toBe('S');
    expect(u.searchParams.get('response_type')).toBe('code');
    expect(JSON.parse(u.searchParams.get('extras')!).featureType).toBe('');
  });

  it('asks for the WhatsApp Business app flow in business_app mode', () => {
    const u = new URL(
      buildSignupDialogUrl({
        appId: 'A',
        configId: 'C',
        redirectUri: 'https://r/cb',
        state: 'S',
        mode: 'business_app',
      }),
    );
    const extras = JSON.parse(u.searchParams.get('extras')!);
    expect(extras.featureType).toBe('whatsapp_business_app_onboarding');
    expect(extras.sessionInfoVersion).toBe('3');
  });
});

describe('parseSignupMode', () => {
  it('only accepts business_app, everything else is the normal flow', () => {
    expect(parseSignupMode('business_app')).toBe('business_app');
    expect(parseSignupMode('new')).toBe('new');
    expect(parseSignupMode('other')).toBe('new');
    expect(parseSignupMode(null)).toBe('new');
    expect(parseSignupMode(undefined)).toBe('new');
  });
});

describe('graph calls', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('exchanges the code with the same redirect uri', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json(200, { access_token: 'tok' }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(
      exchangeSignupCode({ code: 'c', appId: 'a', appSecret: 's', redirectUri: 'https://r/cb' }),
    ).resolves.toBe('tok');
    const url = new URL(String(fetchMock.mock.calls[0][0]));
    expect(url.pathname).toMatch(/oauth\/access_token$/);
    expect(url.searchParams.get('redirect_uri')).toBe('https://r/cb');
  });

  it('throws a MetaApiError on a failed exchange', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(json(400, { error: { message: 'bad code', code: 100 } })),
    );
    await expect(
      exchangeSignupCode({ code: 'c', appId: 'a', appSecret: 's', redirectUri: 'r' }),
    ).rejects.toMatchObject({ name: 'MetaApiError', code: 100 });
  });

  it('reads shared WABA ids from granular scopes', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        json(200, {
          data: {
            expires_at: 1800000000,
            granular_scopes: [
              { scope: 'business_management', target_ids: ['111'] },
              { scope: 'whatsapp_business_messaging', target_ids: ['222', '333'] },
              { scope: 'whatsapp_business_management', target_ids: ['222'] },
            ],
          },
        }),
      ),
    );
    await expect(inspectSignupToken({ token: 't', appId: 'a', appSecret: 's' })).resolves.toEqual({
      wabaIds: ['222', '333'],
      expiresAt: new Date(1800000000 * 1000).toISOString(),
    });
  });
});

describe('token expiry', () => {
  it('treats 0 or missing as never', () => {
    expect(tokenExpiryIso(0)).toBeNull();
    expect(tokenExpiryIso(undefined)).toBeNull();
  });
  it('warns within 10 days and after expiry', () => {
    const now = Date.parse('2027-01-01T00:00:00Z');
    expect(tokenExpiryState(null, now)).toBeNull();
    expect(tokenExpiryState('2027-02-01T00:00:00Z', now)).toBeNull();
    expect(tokenExpiryState('2027-01-08T00:00:00Z', now)).toBe('expiring');
    expect(tokenExpiryState('2026-12-31T00:00:00Z', now)).toBe('expired');
  });
});

describe('small helpers', () => {
  it('ignores non-numeric ids', () => {
    expect(wabaIdsFromScopes([{ scope: 'whatsapp_business_management', target_ids: ['x', '5'] }])).toEqual(['5']);
  });
  it('makes 6-digit pins', () => {
    for (let i = 0; i < 50; i++) expect(newRegistrationPin()).toMatch(/^\d{6}$/);
  });
  it('knows its outcomes', () => {
    expect(isSignupOutcome('connected')).toBe(true);
    expect(isSignupOutcome('connected_business_app')).toBe(true);
    expect(isSignupOutcome('nope')).toBe(false);
    expect(isSignupOutcome(null)).toBe(false);
  });
});

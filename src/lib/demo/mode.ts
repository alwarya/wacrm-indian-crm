export const DEMO_BANNER_TEXT =
  'DEMO - Your Real Data Will Look Like This';

export const DEMO_COOKIE_NAME = 'folloup_demo_mode';
export const DEMO_USER_COOKIE_NAME = 'folloup_demo_user';
export const DEMO_BUSINESS_COOKIE_NAME = 'folloup_demo_business';

export type DemoBusinessType =
  | 'coaching'
  | 'boutique'
  | 'bakery'
  | 'salon'
  | 'clinic'
  | 'jewellery'
  | 'gym'
  | 'restaurant'
  | 'mobile_shop'
  | 'real_estate'
  | 'agro'
  | 'printing';

export interface CustomDemoBusinessConfig {
  businessName: string;
  businessType: DemoBusinessType;
  ownerName: string;
  city: string;
}

export const DEMO_ACCOUNT_ID = '11111111-1111-4111-8111-111111111111';
export const DEMO_OWNER_ID = '22222222-2222-4222-8222-222222222201';
export const DEMO_ADMIN_ID = '22222222-2222-4222-8222-222222222202';
export const DEMO_AGENT_ID = '22222222-2222-4222-8222-222222222203';

function isPlaceholder(val: string | undefined): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  if (!trimmed) return true;
  if (
    trimmed.includes('your-project.supabase.co') ||
    trimmed.includes('your-anon-key') ||
    trimmed.includes('your-service-role-key') ||
    trimmed === 'placeholder'
  ) {
    return true;
  }
  return false;
}

/**
 * Returns true when real Supabase credentials are present in env.
 * Note: Vitest mocks/tests set test values like `https://test.supabase.co`
 * and `anon-key`, which intentionally pass this check so unit tests
 * continue testing the real Supabase paths.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (isPlaceholder(url) || isPlaceholder(key)) return false;
  try {
    const parsed = new URL(url!);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isDemoEnvForced(): boolean {
  return process.env.DEMO_MODE === 'true' || process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
}

export function hasDemoCookieInHeader(cookieHeader: string | null | undefined): boolean {
  if (!cookieHeader) return false;
  return cookieHeader
    .split(';')
    .some((part) => part.trim() === `${DEMO_COOKIE_NAME}=1`);
}

export function getDemoUserFromCookieHeader(cookieHeader: string | null | undefined): string {
  if (!cookieHeader) return DEMO_OWNER_ID;
  for (const part of cookieHeader.split(';')) {
    const [k, v] = part.trim().split('=');
    if (k === DEMO_USER_COOKIE_NAME && v) {
      return decodeURIComponent(v);
    }
  }
  return DEMO_OWNER_ID;
}

/** Browser-side check: true when Supabase is unconfigured or demo cookie is set. */
export function isDemoModeBrowser(): boolean {
  if (isDemoEnvForced() || !isSupabaseConfigured()) return true;
  if (typeof document !== 'undefined') {
    return hasDemoCookieInHeader(document.cookie);
  }
  return false;
}

export function enableDemoModeBrowser(userId: string = DEMO_OWNER_ID): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${DEMO_COOKIE_NAME}=1; path=/; max-age=604800; samesite=lax`;
  document.cookie = `${DEMO_USER_COOKIE_NAME}=${encodeURIComponent(userId)}; path=/; max-age=604800; samesite=lax`;
}

export function disableDemoModeBrowser(): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${DEMO_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
  document.cookie = `${DEMO_USER_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
  document.cookie = `${DEMO_BUSINESS_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
}

export function encodeCustomDemoConfig(cfg: CustomDemoBusinessConfig): string {
  return encodeURIComponent(JSON.stringify(cfg));
}

export function decodeCustomDemoConfig(raw: string | null | undefined): CustomDemoBusinessConfig | null {
  if (!raw) return null;
  try {
    // The value can arrive percent-encoded once (server cookie jar) or twice
    // (raw document.cookie, since Set-Cookie already encodes it). Decode
    // until it is JSON.
    let text = raw;
    for (let i = 0; i < 3 && !text.trim().startsWith('{'); i++) {
      text = decodeURIComponent(text);
    }
    const parsed = JSON.parse(text) as Partial<CustomDemoBusinessConfig>;
    if (!parsed.businessName || !parsed.businessType) return null;
    return {
      businessName: String(parsed.businessName).slice(0, 80),
      businessType: parsed.businessType,
      ownerName: String(parsed.ownerName || 'Owner').slice(0, 60),
      city: String(parsed.city || 'Nagpur').slice(0, 60),
    };
  } catch {
    return null;
  }
}

export function isDemoClient(client: unknown): boolean {
  return Boolean(
    client &&
      typeof client === 'object' &&
      (client as { __isDemoClient?: boolean }).__isDemoClient === true,
  );
}

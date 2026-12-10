import { cookies } from 'next/headers';
import {
  decodeCustomDemoConfig,
  DEMO_BUSINESS_COOKIE_NAME,
  DEMO_COOKIE_NAME,
  DEMO_OWNER_ID,
  DEMO_USER_COOKIE_NAME,
  isDemoEnvForced,
  isSupabaseConfigured,
  type CustomDemoBusinessConfig,
} from './mode';

export async function isDemoModeServer(): Promise<boolean> {
  if (isDemoEnvForced() || !isSupabaseConfigured()) return true;
  try {
    const cookieStore = await cookies();
    return cookieStore.get(DEMO_COOKIE_NAME)?.value === '1';
  } catch {
    return false;
  }
}

export async function getDemoUserIdServer(): Promise<string> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(DEMO_USER_COOKIE_NAME)?.value || DEMO_OWNER_ID;
  } catch {
    return DEMO_OWNER_ID;
  }
}

export async function getDemoBusinessConfigServer(): Promise<CustomDemoBusinessConfig | null> {
  try {
    const cookieStore = await cookies();
    return decodeCustomDemoConfig(cookieStore.get(DEMO_BUSINESS_COOKIE_NAME)?.value);
  } catch {
    return null;
  }
}

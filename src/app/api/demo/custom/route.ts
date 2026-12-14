import { NextResponse } from 'next/server';
import { seedCustomDemoDb, resetDemoDb } from '@/lib/demo/db';
import { BUSINESS_BLUEPRINTS } from '@/lib/demo/custom-business';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  DEMO_COOKIE_NAME,
  DEMO_OWNER_ID,
  DEMO_USER_COOKIE_NAME,
  encodeCustomDemoConfig,
  type CustomDemoBusinessConfig,
  type DemoBusinessType,
} from '@/lib/demo/mode';
import { enforceRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const limited = await enforceRateLimit(`demo-session:${getClientIp(request)}`, RATE_LIMITS.demoSession)
  if (limited) return limited
  const body = await request.json().catch(() => ({}));
  const businessName = String(body?.businessName ?? '').trim();
  const rawType = String(body?.businessType ?? 'boutique') as DemoBusinessType;
  const ownerName = String(body?.ownerName ?? '').trim() || 'Owner';
  const city = String(body?.city ?? '').trim() || 'Nagpur';

  if (!businessName) {
    return NextResponse.json(
      { error: 'Please enter your Business Name' },
      { status: 400 },
    );
  }

  const businessType: DemoBusinessType =
    rawType in BUSINESS_BLUEPRINTS ? rawType : 'boutique';

  const config: CustomDemoBusinessConfig = {
    businessName: businessName.slice(0, 80),
    businessType,
    ownerName: ownerName.slice(0, 60),
    city: city.slice(0, 60),
  };

  seedCustomDemoDb(config);

  const res = NextResponse.json({ ok: true, config });
  res.cookies.set(DEMO_COOKIE_NAME, '1', {
    path: '/',
    maxAge: 604800,
    sameSite: 'lax',
  });
  res.cookies.set(DEMO_USER_COOKIE_NAME, DEMO_OWNER_ID, {
    path: '/',
    maxAge: 604800,
    sameSite: 'lax',
  });
  res.cookies.set(DEMO_BUSINESS_COOKIE_NAME, encodeCustomDemoConfig(config), {
    path: '/',
    maxAge: 604800,
    sameSite: 'lax',
  });

  return res;
}

export async function DELETE(request: Request) {
  const limited = await enforceRateLimit(`demo-session:${getClientIp(request)}`, RATE_LIMITS.demoSession)
  if (limited) return limited
  resetDemoDb();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DEMO_COOKIE_NAME, '', { path: '/', maxAge: 0 });
  res.cookies.set(DEMO_USER_COOKIE_NAME, '', { path: '/', maxAge: 0 });
  res.cookies.set(DEMO_BUSINESS_COOKIE_NAME, '', { path: '/', maxAge: 0 });
  return res;
}

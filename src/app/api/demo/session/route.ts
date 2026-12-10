import { NextResponse } from 'next/server';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  DEMO_COOKIE_NAME,
  DEMO_OWNER_ID,
  DEMO_USER_COOKIE_NAME,
} from '@/lib/demo/mode';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const action = body?.action ?? 'enable';
  const userId = String(body?.userId || DEMO_OWNER_ID);

  const res = NextResponse.json({ ok: true, userId });

  if (action === 'disable') {
    res.cookies.set(DEMO_COOKIE_NAME, '', { path: '/', maxAge: 0 });
    res.cookies.set(DEMO_USER_COOKIE_NAME, '', { path: '/', maxAge: 0 });
    res.cookies.set(DEMO_BUSINESS_COOKIE_NAME, '', { path: '/', maxAge: 0 });
    return res;
  }

  res.cookies.set(DEMO_COOKIE_NAME, '1', {
    path: '/',
    maxAge: 604800,
    sameSite: 'lax',
  });
  res.cookies.set(DEMO_USER_COOKIE_NAME, userId, {
    path: '/',
    maxAge: 604800,
    sameSite: 'lax',
  });
  return res;
}

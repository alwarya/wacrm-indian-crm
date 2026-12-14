import { NextResponse } from 'next/server';
import { resetDemoDb } from '@/lib/demo/db';
import { isDemoModeServer } from '@/lib/demo/server-mode';
import { enforceRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const limited = await enforceRateLimit(`demo-session:${getClientIp(request)}`, RATE_LIMITS.demoSession)
  if (limited) return limited
  if (!(await isDemoModeServer())) {
    return NextResponse.json({ error: 'Demo mode is not active' }, { status: 403 });
  }
  resetDemoDb();
  return NextResponse.json({ ok: true });
}

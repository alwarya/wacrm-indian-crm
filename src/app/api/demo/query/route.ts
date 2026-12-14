import { NextResponse } from 'next/server';
import {
  ensureCustomDemoHydrated,
  executeDemoQuery,
  executeDemoRpc,
  type DemoQueryRequest,
} from '@/lib/demo/db';
import {
  getDemoBusinessConfigServer,
  getDemoUserIdServer,
  isDemoModeServer,
} from '@/lib/demo/server-mode';
import { enforceRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const limited = await enforceRateLimit(`demo-query:${getClientIp(request)}`, RATE_LIMITS.demoQuery)
  if (limited) return limited
  if (!(await isDemoModeServer())) {
    return NextResponse.json({ error: 'Demo mode is not active' }, { status: 403 });
  }

  ensureCustomDemoHydrated(await getDemoBusinessConfigServer());
  const userId = await getDemoUserIdServer();
  const body = await request.json();

  if (body?.kind === 'rpc') {
    const result = executeDemoRpc(
      String(body.name ?? ''),
      (body.args ?? {}) as Record<string, unknown>,
      userId,
    );
    return NextResponse.json(result);
  }

  const req = body?.req as DemoQueryRequest | undefined;
  if (!req || !req.table || !req.action) {
    return NextResponse.json({ error: 'Invalid query request' }, { status: 400 });
  }

  const result = executeDemoQuery(req, userId);
  return NextResponse.json(result);
}

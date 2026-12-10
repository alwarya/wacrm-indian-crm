import { NextResponse } from 'next/server';
import { resetDemoDb } from '@/lib/demo/db';
import { isDemoModeServer } from '@/lib/demo/server-mode';

export async function POST() {
  if (!(await isDemoModeServer())) {
    return NextResponse.json({ error: 'Demo mode is not active' }, { status: 403 });
  }
  resetDemoDb();
  return NextResponse.json({ ok: true });
}

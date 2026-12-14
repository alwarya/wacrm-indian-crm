import { getDemoEvents, type DemoRealtimeEvent } from '@/lib/demo/db';
import { isDemoModeServer } from '@/lib/demo/server-mode';
import { enforceRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

// The demo cookie can be set by anyone, so this stream is effectively
// public. An open-ended stream holds a function for the platform's full
// timeout (300s) on every hit, which bots can turn into cost. Close each
// stream after STREAM_LIFETIME_MS instead: the browser's EventSource
// reconnects on its own after `retry` ms, so the demo keeps receiving
// realtime events.
const STREAM_LIFETIME_MS = 25_000;
const RECONNECT_DELAY_MS = 1_000;
// No `maxDuration` export here on purpose: a route with its own function
// config is deployed as a separate Vercel function, i.e. separate
// instances. Demo writes (send, /api/demo/query) emit on the in-memory
// event bus of *their* instance, so a split-off stream never hears them
// and the inbox list stops updating live. The self-close above already
// bounds each stream to 25s.

export async function GET(request: Request) {
  const limited = await enforceRateLimit(`demo-session:${getClientIp(request)}`, RATE_LIMITS.demoSession)
  if (limited) return limited
  if (!(await isDemoModeServer())) {
    return new Response('Demo mode inactive', { status: 403 });
  }

  const encoder = new TextEncoder();
  const events = getDemoEvents();
  let cleanup: (() => void) | null = null;

  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(`retry: ${RECONNECT_DELAY_MS}\n\n`));

      const send = (evt: DemoRealtimeEvent) => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(evt)}\n\n`));
        } catch {
          cleanup?.();
        }
      };

      const keepalive = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': keepalive\n\n'));
        } catch {
          cleanup?.();
        }
      }, 20_000);

      events.on('change', send);

      const close = () => {
        cleanup?.();
        try {
          controller.close();
        } catch {
          // ignore
        }
      };

      const lifetime = setTimeout(close, STREAM_LIFETIME_MS);

      cleanup = () => {
        clearInterval(keepalive);
        clearTimeout(lifetime);
        events.off('change', send);
      };

      request.signal.addEventListener('abort', close);
    },
    cancel() {
      cleanup?.();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}

import { getDemoEvents, type DemoRealtimeEvent } from '@/lib/demo/db';
import { isDemoModeServer } from '@/lib/demo/server-mode';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  if (!(await isDemoModeServer())) {
    return new Response('Demo mode inactive', { status: 403 });
  }

  const encoder = new TextEncoder();
  const events = getDemoEvents();
  let cleanup: (() => void) | null = null;

  const stream = new ReadableStream({
    start(controller) {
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

      cleanup = () => {
        clearInterval(keepalive);
        events.off('change', send);
      };

      request.signal.addEventListener('abort', () => {
        cleanup?.();
        try {
          controller.close();
        } catch {
          // ignore
        }
      });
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

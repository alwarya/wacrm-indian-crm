import type { SupabaseClient } from '@supabase/supabase-js';
import {
  DEMO_ACCOUNT_ID,
  DEMO_OWNER_ID,
  disableDemoModeBrowser,
  enableDemoModeBrowser,
  getDemoUserFromCookieHeader,
} from './mode';
import type {
  DemoFilterOp,
  DemoOrderOp,
  DemoQueryRequest,
  DemoQueryResult,
} from './types';

export type DemoTransport = {
  query: (req: DemoQueryRequest) => Promise<DemoQueryResult>;
  rpc: (name: string, args: Record<string, unknown>) => Promise<DemoQueryResult>;
  getUserId: () => string;
  setUserId?: (userId: string) => void;
  uploadFile?: (bucket: string, path: string, file: File | Blob) => Promise<string>;
};
type Transport = DemoTransport;

class DemoQueryBuilder {
  private req: DemoQueryRequest;
  private transport: Transport;

  constructor(table: string, transport: Transport) {
    this.transport = transport;
    this.req = {
      table,
      action: 'select',
      filters: [],
      order: [],
    };
  }

  select(columns?: string, options?: { count?: 'exact' | 'planned' | 'estimated'; head?: boolean }) {
    this.req.select = columns ?? '*';
    if (options) this.req.selectOptions = options;
    return this;
  }

  insert(payload: unknown) {
    this.req.action = 'insert';
    this.req.payload = payload;
    return this;
  }

  update(payload: unknown) {
    this.req.action = 'update';
    this.req.payload = payload;
    return this;
  }

  upsert(payload: unknown, options?: { onConflict?: string; ignoreDuplicates?: boolean }) {
    this.req.action = 'upsert';
    this.req.payload = payload;
    this.req.upsertOptions = options ?? null;
    return this;
  }

  delete() {
    this.req.action = 'delete';
    return this;
  }

  eq(col: string, val: unknown) {
    this.req.filters!.push({ op: 'eq', col, val });
    return this;
  }

  neq(col: string, val: unknown) {
    this.req.filters!.push({ op: 'neq', col, val });
    return this;
  }

  gt(col: string, val: unknown) {
    this.req.filters!.push({ op: 'gt', col, val });
    return this;
  }

  gte(col: string, val: unknown) {
    this.req.filters!.push({ op: 'gte', col, val });
    return this;
  }

  lt(col: string, val: unknown) {
    this.req.filters!.push({ op: 'lt', col, val });
    return this;
  }

  lte(col: string, val: unknown) {
    this.req.filters!.push({ op: 'lte', col, val });
    return this;
  }

  in(col: string, val: unknown[]) {
    this.req.filters!.push({ op: 'in', col, val });
    return this;
  }

  is(col: string, val: null | boolean) {
    this.req.filters!.push({ op: 'is', col, val });
    return this;
  }

  ilike(col: string, val: string) {
    this.req.filters!.push({ op: 'ilike', col, val });
    return this;
  }

  contains(col: string, val: unknown) {
    this.req.filters!.push({ op: 'contains', col, val });
    return this;
  }

  or(expr: string) {
    const filter: DemoFilterOp = { op: 'or', val: expr };
    this.req.filters!.push(filter);
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    const o: DemoOrderOp = { col, ascending: opts?.ascending !== false };
    this.req.order!.push(o);
    return this;
  }

  range(from: number, to: number) {
    this.req.range = [from, to];
    return this;
  }

  limit(n: number) {
    this.req.limit = n;
    return this;
  }

  single() {
    this.req.single = 'single';
    return this;
  }

  maybeSingle() {
    this.req.single = 'maybeSingle';
    return this;
  }

  then<TResult1 = DemoQueryResult, TResult2 = never>(
    onfulfilled?: ((value: DemoQueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return this.transport.query(this.req).then(onfulfilled, onrejected);
  }
}

function buildDemoUser(userId: string) {
  const emailMap: Record<string, { email: string; name: string }> = {
    '22222222-2222-4222-8222-222222222201': {
      email: 'rajesh@sharmaclasses.in',
      name: 'Rajesh Sharma',
    },
    '22222222-2222-4222-8222-222222222202': {
      email: 'priya@sharmaclasses.in',
      name: 'Priya Nair',
    },
    '22222222-2222-4222-8222-222222222203': {
      email: 'aman@sharmaclasses.in',
      name: 'Aman Verma',
    },
  };
  const meta = emailMap[userId] ?? emailMap[DEMO_OWNER_ID];
  return {
    id: userId,
    aud: 'authenticated',
    role: 'authenticated',
    email: meta.email,
    user_metadata: { full_name: meta.name, account_id: DEMO_ACCOUNT_ID },
    app_metadata: { provider: 'email' },
    created_at: new Date(Date.now() - 86400_000 * 6).toISOString(),
  };
}

type RealtimeListener = (payload: {
  eventType: string;
  new: Record<string, unknown>;
  old: Record<string, unknown>;
  table: string;
}) => void;

const browserListeners = new Map<string, Set<RealtimeListener>>();
let browserEventSource: EventSource | null = null;

function ensureBrowserEventSource() {
  if (typeof window === 'undefined' || typeof EventSource === 'undefined') return;
  if (browserEventSource) return;
  try {
    const es = new EventSource('/api/demo/events');
    es.onmessage = (msg) => {
      try {
        const evt = JSON.parse(msg.data) as {
          table: string;
          eventType: string;
          new: Record<string, unknown>;
          old: Record<string, unknown>;
        };
        const listeners = browserListeners.get(evt.table);
        if (listeners) {
          listeners.forEach((fn) => fn(evt));
        }
        const wildcard = browserListeners.get('*');
        if (wildcard) {
          wildcard.forEach((fn) => fn(evt));
        }
      } catch {
        // Ignore keepalive / malformed frames
      }
    };
    browserEventSource = es;
  } catch {
    // Ignore SSE failures
  }
}

export function createDemoClientFromTransport(transport: Transport): SupabaseClient {
  const authListeners = new Set<(event: string, session: unknown) => void>();
  const uploadedDemoUrls = new Map<string, string>();

  const client = {
    __isDemoClient: true,
    from(table: string) {
      return new DemoQueryBuilder(table, transport);
    },
    rpc(name: string, args: Record<string, unknown> = {}) {
      return transport.rpc(name, args);
    },
    auth: {
      async getSession() {
        const user = buildDemoUser(transport.getUserId());
        return {
          data: {
            session: {
              access_token: 'demo-access-token',
              refresh_token: 'demo-refresh-token',
              user,
            },
          },
          error: null,
        };
      },
      async getUser() {
        return {
          data: { user: buildDemoUser(transport.getUserId()) },
          error: null,
        };
      },
      async signInWithPassword(creds: { email: string }) {
        const email = (creds?.email || '').toLowerCase();
        let nextId = DEMO_OWNER_ID;
        if (email.includes('priya')) nextId = '22222222-2222-4222-8222-222222222202';
        else if (email.includes('aman')) nextId = '22222222-2222-4222-8222-222222222203';
        transport.setUserId?.(nextId);
        if (typeof document !== 'undefined') enableDemoModeBrowser(nextId);
        const user = buildDemoUser(nextId);
        const session = { access_token: 'demo-access-token', user };
        authListeners.forEach((cb) => cb('SIGNED_IN', session));
        return { data: { user, session }, error: null };
      },
      async signUp(opts: { email: string; options?: { data?: { full_name?: string } } }) {
        if (typeof document !== 'undefined') enableDemoModeBrowser(DEMO_OWNER_ID);
        const user = buildDemoUser(DEMO_OWNER_ID);
        return { data: { user, session: { access_token: 'demo-access-token', user } }, error: null };
      },
      async signOut() {
        if (typeof document !== 'undefined') disableDemoModeBrowser();
        authListeners.forEach((cb) => cb('SIGNED_OUT', null));
        return { error: null };
      },
      async updateUser() {
        return { data: { user: buildDemoUser(transport.getUserId()) }, error: null };
      },
      async resetPasswordForEmail() {
        return { data: {}, error: null };
      },
      onAuthStateChange(cb: (event: string, session: unknown) => void) {
        authListeners.add(cb);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                authListeners.delete(cb);
              },
            },
          },
        };
      },
    },
    storage: {
      from(bucket: string) {
        return {
          async upload(path: string, file: File | Blob) {
            if (transport.uploadFile) {
              const url = await transport.uploadFile(bucket, path, file);
              if (url) uploadedDemoUrls.set(path, url);
              return { data: { path }, error: null };
            }
            return { data: { path }, error: null };
          },
          getPublicUrl(path: string) {
            const cached = uploadedDemoUrls.get(path);
            if (cached) return { data: { publicUrl: cached } };
            if (path.startsWith('data:') || path.startsWith('http') || path.startsWith('/')) {
              return { data: { publicUrl: path } };
            }
            return { data: { publicUrl: `/api/demo/file?path=${encodeURIComponent(path)}` } };
          },
          async remove() {
            return { data: [], error: null };
          },
        };
      },
    },
    channel(_name: string) {
      const registrations: Array<{ table: string; cb: RealtimeListener }> = [];
      const chan = {
        on(
          _type: string,
          filter: { event?: string; schema?: string; table?: string },
          cb: RealtimeListener,
        ) {
          const table = filter.table ?? '*';
          registrations.push({ table, cb });
          let set = browserListeners.get(table);
          if (!set) {
            set = new Set();
            browserListeners.set(table, set);
          }
          set.add(cb);
          return chan;
        },
        subscribe(statusCb?: (status: string) => void) {
          ensureBrowserEventSource();
          setTimeout(() => statusCb?.('SUBSCRIBED'), 0);
          return chan;
        },
        unsubscribe() {
          for (const reg of registrations) {
            browserListeners.get(reg.table)?.delete(reg.cb);
          }
          return Promise.resolve('ok');
        },
      };
      return chan;
    },
    removeChannel(chan: { unsubscribe?: () => void }) {
      chan?.unsubscribe?.();
      return Promise.resolve('ok');
    },
  };

  return client as unknown as SupabaseClient;
}

let cachedBrowserClient: SupabaseClient | undefined;

export function createDemoBrowserClient(): SupabaseClient {
  if (cachedBrowserClient) return cachedBrowserClient;
  let activeUserId =
    typeof document !== 'undefined'
      ? getDemoUserFromCookieHeader(document.cookie)
      : DEMO_OWNER_ID;

  cachedBrowserClient = createDemoClientFromTransport({
    getUserId: () => {
      if (typeof document !== 'undefined') {
        activeUserId = getDemoUserFromCookieHeader(document.cookie);
      }
      return activeUserId;
    },
    setUserId: (id) => {
      activeUserId = id;
    },
    async query(req) {
      const res = await fetch('/api/demo/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'query', req }),
      });
      if (!res.ok) {
        return { data: null, error: { message: `Demo query failed (${res.status})` } };
      }
      return (await res.json()) as DemoQueryResult;
    },
    async rpc(name, args) {
      const res = await fetch('/api/demo/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'rpc', name, args }),
      });
      if (!res.ok) {
        return { data: null, error: { message: `Demo RPC failed (${res.status})` } };
      }
      return (await res.json()) as DemoQueryResult;
    },
    async uploadFile(_bucket, _path, file) {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.onerror = () => resolve('');
        reader.readAsDataURL(file);
      });
    },
  });

  return cachedBrowserClient;
}

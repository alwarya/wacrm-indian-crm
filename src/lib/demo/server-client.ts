import type { SupabaseClient } from '@supabase/supabase-js';
import { DEMO_OWNER_ID } from './mode';
import { createDemoClientFromTransport } from './supabase-adapter';
import { executeDemoQuery, executeDemoRpc } from './db';

export function createDemoServerClient(userId: string = DEMO_OWNER_ID): SupabaseClient {
  return createDemoClientFromTransport({
    getUserId: () => userId,
    async query(req) {
      return executeDemoQuery(req, userId);
    },
    async rpc(name, args) {
      return executeDemoRpc(name, args, userId);
    },
  });
}

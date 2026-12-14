import type { SupabaseClient } from '@supabase/supabase-js'
import { getDemoUserIdServer, isDemoModeServer } from '@/lib/demo/server-mode'
import { createDemoServerClient } from '@/lib/demo/server-client'
import { supabaseAdmin } from '@/lib/automations/admin-client'

/**
 * Service-role client for a route that already resolved the caller with
 * `getCurrentAccount()` / `requireRole()`.
 *
 * The demo cookie is set by the browser, so anyone can send it. With it,
 * `createClient()` hands back the in-memory demo client and the caller
 * gets the fake demo identity (demo account id, owner role). The plain
 * `supabaseAdmin()` factories only switch to demo when DEMO_MODE is set
 * in the environment, so pairing them with that identity ran privileged
 * service-role queries against the production database for an
 * unauthenticated visitor. Route handlers must use this helper instead:
 * in demo mode it returns the demo client, so demo requests never reach
 * the real database with elevated rights.
 */
export async function adminClientForRequest(): Promise<SupabaseClient> {
  if (await isDemoModeServer()) {
    return createDemoServerClient(await getDemoUserIdServer())
  }
  return supabaseAdmin()
}

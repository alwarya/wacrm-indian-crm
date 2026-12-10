import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { isDemoEnvForced, isSupabaseConfigured } from '@/lib/demo/mode'
import { createDemoServerClient } from '@/lib/demo/server-client'

// Lazy, shared service-role client for the AI auto-reply path.
// Mirrors src/lib/flows/admin-client.ts and src/lib/automations/admin-client.ts
// — the inbound webhook has no `auth.uid()`, so the bot reads config +
// conversation state and sends through the service role.
let _adminClient: SupabaseClient | null = null

export function supabaseAdmin(): SupabaseClient {
  if (isDemoEnvForced() || !isSupabaseConfigured()) {
    return createDemoServerClient()
  }
  if (!_adminClient) {
    _adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    )
  }
  return _adminClient
}

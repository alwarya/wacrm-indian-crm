import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { getDemoUserIdServer, isDemoModeServer } from '@/lib/demo/server-mode'
import { hydrateDemoAiConfig } from '@/lib/ai/demo-config-cookie'
import { createDemoServerClient } from '@/lib/demo/server-client'

export async function createClient() {
  if (await isDemoModeServer()) {
    const userId = await getDemoUserIdServer()
    await hydrateDemoAiConfig()
    return createDemoServerClient(userId)
  }

  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing sessions.
          }
        },
      },
    }
  )
}

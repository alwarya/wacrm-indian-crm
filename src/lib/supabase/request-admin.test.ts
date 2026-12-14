import { beforeEach, describe, expect, it, vi } from 'vitest'

const isDemoModeServer = vi.fn<() => Promise<boolean>>()
const demoClient = { kind: 'demo' }
const realAdmin = { kind: 'service-role' }

vi.mock('@/lib/demo/server-mode', () => ({
  isDemoModeServer: () => isDemoModeServer(),
  getDemoUserIdServer: async () => 'demo-user',
}))
vi.mock('@/lib/demo/server-client', () => ({
  createDemoServerClient: vi.fn(() => demoClient),
}))
vi.mock('@/lib/automations/admin-client', () => ({
  supabaseAdmin: vi.fn(() => realAdmin),
}))

import { adminClientForRequest } from './request-admin'
import { createDemoServerClient } from '@/lib/demo/server-client'
import { supabaseAdmin } from '@/lib/automations/admin-client'

describe('adminClientForRequest', () => {
  beforeEach(() => {
    isDemoModeServer.mockReset()
  })

  it('never hands the service-role client to a demo-cookie request', async () => {
    isDemoModeServer.mockResolvedValue(true)
    await expect(adminClientForRequest()).resolves.toBe(demoClient)
    expect(createDemoServerClient).toHaveBeenCalledWith('demo-user')
    expect(supabaseAdmin).not.toHaveBeenCalled()
  })

  it('returns the service-role client outside demo mode', async () => {
    isDemoModeServer.mockResolvedValue(false)
    await expect(adminClientForRequest()).resolves.toBe(realAdmin)
    expect(createDemoServerClient).not.toHaveBeenCalled()
  })
})

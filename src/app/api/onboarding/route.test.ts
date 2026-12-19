import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  rows: new Map<string, Record<string, unknown>>(),
  updates: [] as Array<{ table: string; values: Record<string, unknown> }>,
  inserts: [] as Array<{ table: string; values: unknown }>,
  role: 'owner' as 'owner' | 'admin' | 'agent',
}))

function fakeSupabase() {
  const from = (table: string) => {
    const api: Record<string, unknown> = {}
    Object.assign(api, {
      select: () => api,
      eq: () => api,
      maybeSingle: async () => ({ data: table === 'account_onboarding' ? (state.rows.get('acc') ?? null) : null, error: null }),
      upsert: async (values: Record<string, unknown>) => {
        state.rows.set('acc', values)
        return { error: null }
      },
      update: (values: Record<string, unknown>) => {
        state.updates.push({ table, values })
        return api
      },
      insert: async (values: unknown) => {
        state.inserts.push({ table, values })
        return { error: null }
      },
      then: (resolve: (v: unknown) => void) => resolve({ count: 0, error: null, data: null }),
    })
    return api
  }
  return { from }
}

vi.mock('@/lib/auth/account', async (orig) => {
  const actual = await orig<typeof import('@/lib/auth/account')>()
  const ctx = () => ({ supabase: fakeSupabase(), accountId: 'acc', userId: 'u', role: state.role, account: { id: 'acc', name: 'x' } })
  return {
    ...actual,
    getCurrentAccount: async () => ctx(),
    requireRole: async () => {
      if (state.role === 'agent') throw new actual.ForbiddenError('no')
      return ctx()
    },
  }
})

import { GET, PUT } from './route'

const put = (body: unknown) =>
  PUT(new Request('http://x/api/onboarding', { method: 'PUT', body: JSON.stringify(body) }))

beforeEach(() => {
  state.rows.clear()
  state.updates = []
  state.inserts = []
  state.role = 'owner'
})

describe('/api/onboarding', () => {
  it('saves step by step and resumes where the owner stopped', async () => {
    let res = await put({ step: 'business', data: { type: 'kirana' } })
    expect(res.status).toBe(200)
    res = await put({ step: 'shop', data: { shopName: 'Sharma Store', ownerName: 'Ramesh', city: 'Nagpur' } })
    expect((await res.json()).resumeAt).toBe('whatsapp')
    // The account name follows the shop name.
    expect(state.updates).toContainEqual({ table: 'accounts', values: { name: 'Sharma Store' } })

    // Coming back later: GET resumes at step 3 with the answers kept.
    const json = await (await GET()).json()
    expect(json.resumeAt).toBe('whatsapp')
    expect(json.progress.data.shop.city).toBe('Nagpur')
  })

  it('returns field errors in simple keys', async () => {
    const res = await put({ step: 'whatsapp', data: { number: '123', replyLang: 'hi' } })
    expect(res.status).toBe(400)
    expect(await res.json()).toEqual({ errors: { number: 'number' } })
  })

  it('only lets optional steps be skipped', async () => {
    expect((await put({ step: 'shop', skip: true })).status).toBe(400)
    expect((await put({ step: 'reminders', skip: true })).status).toBe(200)
  })

  it('will not finish before the required steps', async () => {
    const res = await put({ step: 'golive', finish: true })
    expect(await res.json()).toEqual({ errors: { form: 'finishEarlier' } })
  })

  it('finishes after the required steps and turns priced items into products', async () => {
    await put({ step: 'business', data: { type: 'salon' } })
    await put({ step: 'shop', data: { shopName: 'Glow', ownerName: 'Asha', city: 'Pune' } })
    await put({ step: 'whatsapp', data: { number: '9876543210', replyLang: 'mr' } })
    await put({ step: 'catalogue', data: { items: [{ name: 'Haircut', price: '250' }, { name: 'Facial', price: '' }] } })
    await put({ step: 'reminders', skip: true })
    const res = await put({ step: 'golive', finish: true })
    const json = await res.json()
    expect(json.progress.completedAt).toBeTruthy()
    const products = state.inserts.find((i) => i.table === 'products')?.values as Array<{ name: string }>
    expect(products.map((p) => p.name)).toEqual(['Haircut'])
  })

  it('refuses changes from a member below admin', async () => {
    state.role = 'agent'
    expect((await put({ step: 'business', data: { type: 'kirana' } })).status).toBe(403)
  })
})

import { describe, expect, it } from 'vitest'
import { kakaPreflight } from './preflight'

type Tables = Record<string, { rows?: unknown[]; one?: unknown; error?: { message: string } }>

function fakeDb(tables: Tables) {
  return {
    from(table: string) {
      const t = tables[table] ?? {}
      const result = { data: t.rows ?? [], error: t.error ?? null }
      const api: Record<string, unknown> = {
        select: () => api,
        eq: () => api,
        in: () => api,
        limit: () => api,
        maybeSingle: async () => ({ data: t.one ?? null, error: t.error ?? null }),
        then: (resolve: (v: unknown) => void) => resolve(result),
      }
      return api
    },
  } as never
}

describe('kakaPreflight', () => {
  it('passes when nothing else would reply', async () => {
    const r = await kakaPreflight(
      fakeDb({ whatsapp_config: { one: { status: 'connected' } }, ai_configs: { one: { is_active: false } } }),
      'acc',
    )
    expect(r.ok).toBe(true)
    expect(r.items.find((i) => i.id === 'ai_for_questions')?.ok).toBe(false) // a warning only
  })

  it('names the automations and Flows that would cause double replies', async () => {
    const r = await kakaPreflight(
      fakeDb({
        whatsapp_config: { one: { status: 'connected' } },
        automations: { rows: [{ id: 'a1', name: 'Auto welcome' }] },
        flows: { rows: [{ id: 'f1', name: 'Diwali offer' }] },
      }),
      'acc',
    )
    expect(r.ok).toBe(false)
    expect(r.items.find((i) => i.id === 'no_message_automations')?.detail).toContain('Auto welcome')
    expect(r.items.find((i) => i.id === 'no_active_flows')?.detail).toContain('Diwali offer')
  })

  it('flags a missing migration 085', async () => {
    const r = await kakaPreflight(
      fakeDb({ whatsapp_config: { one: { status: 'connected' } }, kaka_sessions: { error: { message: 'relation does not exist' } } }),
      'acc',
    )
    expect(r.ok).toBe(false)
    expect(r.items.find((i) => i.id === 'sessions_table')?.detail).toMatch(/085/)
  })
})

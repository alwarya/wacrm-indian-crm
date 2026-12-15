import { describe, expect, it, vi } from 'vitest'
import { applyOptChanges, blocksTemplateForOptOut, extractOptChanges } from './opt-status'

function payload(phoneNumberId: string | undefined, msgs: Array<Record<string, unknown>>) {
  return {
    entry: [
      {
        changes: [
          {
            value: {
              ...(phoneNumberId ? { metadata: { phone_number_id: phoneNumberId } } : {}),
              messages: msgs,
            },
          },
        ],
      },
    ],
  }
}

describe('extractOptChanges', () => {
  it('extracts STOP and START with the receiving phone_number_id', () => {
    const out = extractOptChanges(
      payload('pn-1', [
        { from: '919871122334', type: 'text', text: { body: 'STOP' } },
        { from: '+91 98230 11223', type: 'text', text: { body: ' start ' } },
        { from: '919800000000', type: 'text', text: { body: 'fees kitni hai' } },
      ]),
    )
    expect(out).toEqual([
      { phoneNumberId: 'pn-1', phone: '919871122334', optedOut: true },
      { phoneNumberId: 'pn-1', phone: '919823011223', optedOut: false },
    ])
  })

  it('ignores payloads without a phone_number_id and the unsigned simulator format', () => {
    expect(
      extractOptChanges(payload(undefined, [{ from: '919871122334', text: { body: 'STOP' } }])),
    ).toEqual([])
    expect(extractOptChanges({ from: '919871122334', text: 'STOP' })).toEqual([])
  })
})

function fakeAdmin(configRows: Array<{ account_id: string }>) {
  const updates: Array<{ patch: Record<string, unknown>; phone?: unknown; accounts?: unknown }> = []
  const admin = {
    from: vi.fn((table: string) => {
      if (table === 'whatsapp_config') {
        return { select: () => ({ eq: async () => ({ data: configRows, error: null }) }) }
      }
      const rec: { patch: Record<string, unknown>; phone?: unknown; accounts?: unknown } = { patch: {} }
      return {
        update: (patch: Record<string, unknown>) => {
          rec.patch = patch
          return {
            eq: (_col: string, phone: unknown) => {
              rec.phone = phone
              return {
                in: async (_c: string, accounts: unknown) => {
                  rec.accounts = accounts
                  updates.push(rec)
                  return { error: null }
                },
              }
            },
          }
        },
      }
    }),
  }
  return { admin, updates }
}

describe('applyOptChanges', () => {
  it('scopes the update to the owning business', async () => {
    const { admin, updates } = fakeAdmin([{ account_id: 'acc-A' }])
    await applyOptChanges(admin, [{ phoneNumberId: 'pn-1', phone: '919871122334', optedOut: true }])
    expect(updates).toHaveLength(1)
    expect(updates[0].accounts).toEqual(['acc-A'])
    expect(updates[0].phone).toBe('919871122334')
    expect(updates[0].patch.opted_in).toBe(false)
    expect(updates[0].patch.opted_out_at).toEqual(expect.any(String))
  })

  it('does nothing for an unknown phone_number_id', async () => {
    const { admin, updates } = fakeAdmin([])
    await applyOptChanges(admin, [{ phoneNumberId: 'nope', phone: '919871122334', optedOut: true }])
    expect(updates).toHaveLength(0)
  })

  it('opts back in and clears opted_out_at', async () => {
    const { admin, updates } = fakeAdmin([{ account_id: 'acc-A' }])
    await applyOptChanges(admin, [{ phoneNumberId: 'pn-1', phone: '919871122334', optedOut: false }])
    expect(updates[0].patch).toEqual({ opted_in: true, opted_out_at: null })
  })
})

describe('blocksTemplateForOptOut', () => {
  it('lets every template through for opted-in or unknown contacts', () => {
    expect(blocksTemplateForOptOut({ opted_in: true }, 'MARKETING')).toBe(false)
    expect(blocksTemplateForOptOut({}, 'MARKETING')).toBe(false)
    expect(blocksTemplateForOptOut(null, null)).toBe(false)
  })
  it('blocks marketing (or unknown) templates for opted-out contacts', () => {
    expect(blocksTemplateForOptOut({ opted_in: false }, 'MARKETING')).toBe(true)
    expect(blocksTemplateForOptOut({ opted_in: false }, 'Marketing')).toBe(true)
    expect(blocksTemplateForOptOut({ opted_in: false }, null)).toBe(true)
  })
  it('still allows utility and authentication templates', () => {
    expect(blocksTemplateForOptOut({ opted_in: false }, 'UTILITY')).toBe(false)
    expect(blocksTemplateForOptOut({ opted_in: false }, 'Authentication')).toBe(false)
  })
})

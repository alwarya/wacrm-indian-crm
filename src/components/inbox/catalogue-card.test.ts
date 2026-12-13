import { describe, expect, it, vi } from 'vitest'

vi.mock('@/hooks/use-auth', () => ({ useAuth: () => ({}) }))
vi.mock('@/lib/supabase/client', () => ({ createClient: () => ({}) }))

import { catalogueCardText } from './money-tools-dialogs'

describe('catalogueCardText', () => {
  it('includes the price and GST note for a real product', () => {
    expect(
      catalogueCardText(
        { key: '1', name: 'Titan analog watch', price: 5000, taxNote: '+ 18% GST', sku: 'TTN-500' },
        'Alwarya Watches',
      ),
    ).toBe(
      '🛍️ *Titan analog watch*\n💰 Price: ₹5,000 (+ 18% GST)\n✨ Available at Alwarya Watches. Reply YES to book or ask for photos!',
    )
  })

  it('omits the GST note when there is none', () => {
    expect(
      catalogueCardText({ key: '1', name: 'Gift box', price: 150, taxNote: '', sku: null }, 'Shop'),
    ).toContain('💰 Price: ₹150\n')
  })
})

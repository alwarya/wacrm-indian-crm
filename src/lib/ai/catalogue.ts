import type { SupabaseClient } from '@supabase/supabase-js'

// ============================================================
// The account's product list (Settings → Invoices & products), given to
// the AI so it answers "what do you sell?" and "how much is X?" from the
// business's real catalogue instead of guessing from chat history.
// ============================================================

/** Cap on products put in the prompt; bounds tokens on the BYO key. */
export const MAX_CATALOGUE_PRODUCTS = 100

export interface CatalogueProduct {
  name: string
  sku: string | null
  unit: string
  unit_price: number | string
  gst_rate: number | string
  price_includes_gst: boolean
}

export interface Catalogue {
  products: CatalogueProduct[]
  /** True when the account has more products than were included. */
  truncated: boolean
}

/**
 * Load the account's active products, best-effort: any failure (e.g. the
 * products table not migrated yet) yields an empty catalogue so a reply
 * is never lost over it.
 */
export async function loadCatalogue(db: SupabaseClient, accountId: string): Promise<Catalogue> {
  try {
    const { data, error } = await db
      .from('products')
      .select('name, sku, unit, unit_price, gst_rate, price_includes_gst')
      .eq('account_id', accountId)
      .eq('is_active', true)
      .order('name')
      .limit(MAX_CATALOGUE_PRODUCTS + 1)
    if (error || !data) return { products: [], truncated: false }
    const rows = data as CatalogueProduct[]
    return {
      products: rows.slice(0, MAX_CATALOGUE_PRODUCTS),
      truncated: rows.length > MAX_CATALOGUE_PRODUCTS,
    }
  } catch {
    return { products: [], truncated: false }
  }
}

const rupees = (v: number | string) =>
  `₹${Number(v).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** One line per product, e.g. "- Titan watch (SKU TTN-1): ₹5,000.00 per pcs + 18% GST". */
export function formatCatalogue(catalogue: Catalogue): string {
  const lines = catalogue.products.map((p) => {
    const rate = Number(p.gst_rate)
    const gst =
      rate === 0 ? 'no GST' : p.price_includes_gst ? `incl. ${rate}% GST` : `+ ${rate}% GST`
    const sku = p.sku ? ` (SKU ${p.sku})` : ''
    return `- ${p.name}${sku}: ${rupees(p.unit_price)} per ${p.unit || 'pcs'} ${gst}`
  })
  if (catalogue.truncated) {
    lines.push(`- …and more products not listed here (only the first ${MAX_CATALOGUE_PRODUCTS} are shown).`)
  }
  return lines.join('\n')
}

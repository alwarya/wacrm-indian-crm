// GST state / union-territory codes (the first two digits of a GSTIN).
// Used for the seller's state, the place of supply, and to decide
// CGST + SGST (same state) versus IGST (different state).

export interface GstState {
  code: string
  name: string
}

export const GST_STATES: readonly GstState[] = [
  { code: '01', name: 'Jammu and Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra and Nagar Haveli and Daman and Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman and Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
  { code: '38', name: 'Ladakh' },
  { code: '97', name: 'Other Territory' },
]

const BY_CODE = new Map(GST_STATES.map((s) => [s.code, s]))

export function gstStateName(code: string | null | undefined): string | null {
  return code ? (BY_CODE.get(code)?.name ?? null) : null
}

export function isGstStateCode(code: string | null | undefined): boolean {
  return !!code && BY_CODE.has(code)
}

const GSTIN_CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

/** Uppercase and strip spaces, so "27aapfu 0939f1zv" → "27AAPFU0939F1ZV". */
export function normalizeGstin(raw: string): string {
  return raw.replace(/\s+/g, '').toUpperCase()
}

/**
 * Structural GSTIN check: 15 characters, a known state code, a PAN
 * shape in positions 3–12, "Z" in position 14, and the mod-36 check
 * digit in position 15. Catches typos before they're printed on an
 * invoice; it does not prove the GSTIN is registered.
 */
export function isValidGstin(raw: string): boolean {
  const gstin = normalizeGstin(raw)
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) return false
  if (!isGstStateCode(gstin.slice(0, 2))) return false
  return gstinCheckChar(gstin.slice(0, 14)) === gstin[14]
}

/** The mod-36 check character for the first 14 characters of a GSTIN. */
export function gstinCheckChar(first14: string): string {
  let sum = 0
  for (let i = 0; i < 14; i++) {
    const value = GSTIN_CHARSET.indexOf(first14[i])
    const product = value * (i % 2 === 0 ? 1 : 2)
    sum += Math.floor(product / 36) + (product % 36)
  }
  return GSTIN_CHARSET[(36 - (sum % 36)) % 36]
}

/** The state code a GSTIN belongs to, or null. */
export function gstinStateCode(gstin: string | null | undefined): string | null {
  if (!gstin) return null
  const code = normalizeGstin(gstin).slice(0, 2)
  return isGstStateCode(code) ? code : null
}

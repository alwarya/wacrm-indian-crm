/**
 * The business behind FolloUp, as printed on the public policy pages
 * (/terms, /privacy, /refund-policy, /contact). Razorpay and Meta both
 * check these pages, so the details must match the KYC documents.
 *
 * Fill these in before applying for live Razorpay keys. Empty fields
 * are hidden on the pages rather than shown blank.
 */
export const BUSINESS = {
  /** Registered legal name (as on PAN / GST certificate). */
  legalName: 'FolloUp',
  /** Owner of the sole proprietorship who manages the business. */
  proprietor: 'Aishwarya Chandrashekhar Thorat',
  /** Legal form of the business. */
  entityType: 'sole proprietorship',
  /** Name customers know you by. */
  brandName: 'FolloUp',
  /** Full registered address, one line. */
  address: '204 Mayee Apartment, Kukde Layout, Rameshwari Road, Nagpur, Maharashtra 440027, India',
  /** City whose courts have jurisdiction (usually the registered city). */
  city: 'Nagpur',
  /** Customer support: account, billing, payments, grievances. */
  supportEmail: 'support@folloup.in',
  /** General and admin contact: sales, partnerships, everything else. */
  contactEmail: 'hello@folloup.in',
  /** +91 number shown for support, e.g. "+91 98765 43210". */
  supportPhone: '+91 96996 26418',
  /** Support hours, e.g. "Mon–Sat, 10 am – 7 pm IST". */
  supportHours: '',
  /** GSTIN, if registered. */
  gstin: '',
  /** Grievance officer (IT Rules 2021 / DPDP Act); defaults to support contact. */
  grievanceOfficer: '',
  /** Date the policies were last changed, ISO (YYYY-MM-DD). */
  policiesUpdated: '2026-12-14',
} as const

export const businessName = (): string => BUSINESS.legalName || BUSINESS.brandName

/**
 * Independent digits-only WhatsApp demo number (currently same value as BUSINESS.supportPhone,
 * kept separate so changing the demo number never changes the legal support phone).
 */
export const WHATSAPP_DEMO_NUMBER = '919699626418'

/** Central click-to-chat base URL for FolloUp WhatsApp demo links. */
export const WHATSAPP_DEMO_URL = `https://wa.me/${WHATSAPP_DEMO_NUMBER}`

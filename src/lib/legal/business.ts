/**
 * The business behind WACRM, as printed on the public policy pages
 * (/terms, /privacy, /refund-policy, /contact). Razorpay and Meta both
 * check these pages, so the details must match the KYC documents.
 *
 * Fill these in before applying for live Razorpay keys. Empty fields
 * are hidden on the pages rather than shown blank.
 */
export const BUSINESS = {
  /** Registered legal name (as on PAN / GST certificate). */
  legalName: '',
  /** Name customers know you by. */
  brandName: 'WACRM',
  /** Full registered address, one line. */
  address: '',
  /** City whose courts have jurisdiction (usually the registered city). */
  city: '',
  supportEmail: '',
  /** +91 number shown for support, e.g. "+91 98765 43210". */
  supportPhone: '',
  /** Support hours, e.g. "Mon–Sat, 10 am – 7 pm IST". */
  supportHours: '',
  /** GSTIN, if registered. */
  gstin: '',
  /** Grievance officer (IT Rules 2021 / DPDP Act); defaults to support contact. */
  grievanceOfficer: '',
  /** Date the policies were last changed, ISO (YYYY-MM-DD). */
  policiesUpdated: '2026-12-13',
} as const

export const businessName = (): string => BUSINESS.legalName || BUSINESS.brandName

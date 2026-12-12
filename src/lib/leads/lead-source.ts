/**
 * Lead-source tracking.
 *
 * A business prints a QR / shares a link whose pre-filled WhatsApp text
 * ends with a short tag (`#diwali`). The first time a customer writes in
 * with that tag — or arrives from a Meta click-to-WhatsApp ad — the
 * contact is stamped with where they came from. First touch wins.
 */

export const SOURCE_CODE_MAX = 30;
export const META_AD_CODE = 'meta_ad';
export const META_POST_CODE = 'meta_post';

const TAG_REGEX = /(?:^|\s)#([a-z0-9][a-z0-9_-]{1,29})(?![a-z0-9_-])/gi;

export interface LeadSource {
  code: string;
  label: string;
}

/** Subset of Meta's `messages[].referral` (click-to-WhatsApp ad / post). */
export interface MetaReferral {
  source_url?: string;
  source_id?: string;
  source_type?: string; // 'ad' | 'post'
  headline?: string;
  body?: string;
}

/** `Diwali Poster!` → `diwali-poster` (valid source code, ≤30 chars). */
export function slugifyCode(label: string): string {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, SOURCE_CODE_MAX)
    .replace(/-+$/g, '');
  return slug.length >= 2 ? slug : 'source';
}

/** Picks a code not already in `taken`, suffixing -2, -3… when needed. */
export function uniqueCode(label: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  const base = slugifyCode(label);
  if (!used.has(base)) return base;
  for (let n = 2; n < 1000; n += 1) {
    const suffix = `-${n}`;
    const candidate = base.slice(0, SOURCE_CODE_MAX - suffix.length) + suffix;
    if (!used.has(candidate)) return candidate;
  }
  return `${base.slice(0, 24)}-${Date.now() % 100000}`;
}

/** `#tags` in a message, lower-cased, in the order they appear. */
export function extractSourceCodes(text: string | null | undefined): string[] {
  if (!text) return [];
  const out: string[] = [];
  for (const m of text.matchAll(TAG_REGEX)) out.push(m[1].toLowerCase());
  return out;
}

export function referralToSource(
  referral: MetaReferral | null | undefined
): LeadSource | null {
  if (!referral || typeof referral !== 'object') return null;
  const isPost = referral.source_type === 'post';
  const kind = isPost ? 'Meta Post' : 'Meta Ad';
  const headline = (referral.headline ?? '').trim().slice(0, 60);
  return {
    code: isPost ? META_POST_CODE : META_AD_CODE,
    label: headline ? `${kind}: ${headline}` : kind,
  };
}

/**
 * wa.me link whose pre-filled text carries the source tag. Returns null
 * when the business number is unusable. A bare 10-digit Indian mobile is
 * assumed to be +91.
 */
export function buildWaLink(
  displayNumber: string | null | undefined,
  code: string,
  greeting = 'Hi, mujhe jaankari chahiye 🙏'
): string | null {
  let digits = (displayNumber ?? '').replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`${greeting} #${code}`)}`;
}

// Minimal structural type so tests/demo can pass any supabase-like client.
interface DbLike {
  from: (table: string) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

interface ContactLike {
  id: string;
  lead_source?: string | null;
  lead_source_code?: string | null;
}

/**
 * Stamps `contact` with its lead source if it has none yet. Never throws:
 * attribution is best-effort and must not block message handling (it also
 * quietly does nothing before migration 063 is applied).
 */
export async function applyLeadSource(
  db: DbLike,
  accountId: string,
  contact: ContactLike,
  input: { text?: string | null; referral?: MetaReferral | null }
): Promise<LeadSource | null> {
  try {
    if (contact.lead_source_code || contact.lead_source) return null;

    let source: LeadSource | null = null;

    const codes = extractSourceCodes(input.text);
    if (codes.length > 0) {
      const { data, error } = await db
        .from('lead_sources')
        .select('code, label')
        .eq('account_id', accountId)
        .in('code', codes);
      if (!error && Array.isArray(data)) {
        const byCode = new Map<string, LeadSource>(
          (data as LeadSource[]).map((s) => [s.code, s])
        );
        for (const code of codes) {
          const hit = byCode.get(code);
          if (hit) {
            source = { code: hit.code, label: hit.label };
            break;
          }
        }
      }
    }

    if (!source) source = referralToSource(input.referral);
    if (!source) return null;

    const { error } = await db
      .from('contacts')
      .update({ lead_source: source.label, lead_source_code: source.code })
      .eq('id', contact.id)
      .eq('account_id', accountId);
    if (error) return null;

    contact.lead_source = source.label;
    contact.lead_source_code = source.code;
    return source;
  } catch (err) {
    console.warn('[lead-source] attribution skipped:', err);
    return null;
  }
}

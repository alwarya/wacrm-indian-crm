// Pure parsing of a stored handover summary, safe to import in the
// browser (the banner) as well as on the server. See handover-summary.ts.

/** Drop a reasoning model's `<think>…</think>` block if it leaks into content. */
function stripThinking(text: string): string {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<think>[\s\S]*$/i, '').trim()
}

const MAX_LINE_CHARS = 160

export const HANDOVER_LABELS = ['Wants', 'Tried', 'Missing'] as const
export type HandoverLabel = (typeof HANDOVER_LABELS)[number]

export interface HandoverLine {
  label: HandoverLabel
  text: string
}

/** Split a stored summary back into labelled lines (for display). */
export function parseHandoverSummary(raw: string | null | undefined): HandoverLine[] {
  if (!raw) return []
  const byLabel = new Map<HandoverLabel, string>()
  for (const rawLine of stripThinking(raw).split('\n')) {
    const line = rawLine.replace(/^[\s*\-•\d.)]+/, '').replace(/\*\*/g, '').trim()
    const m = line.match(/^(wants|tried|missing)\s*[:\-–]\s*(.+)$/i)
    if (!m) continue
    const label = (m[1][0].toUpperCase() + m[1].slice(1).toLowerCase()) as HandoverLabel
    const text = m[2].trim()
    if (!text || byLabel.has(label)) continue
    byLabel.set(
      label,
      text.length > MAX_LINE_CHARS ? `${text.slice(0, MAX_LINE_CHARS - 1).trimEnd()}…` : text,
    )
  }
  return HANDOVER_LABELS.filter((l) => byLabel.has(l)).map((label) => ({
    label,
    text: byLabel.get(label)!,
  }))
}


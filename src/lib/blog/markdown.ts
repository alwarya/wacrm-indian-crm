/**
 * A deliberately small Markdown reader for blog posts. It turns a post's
 * body into plain data that React renders, so no HTML string from a post
 * ever reaches the page. Anything it doesn't know is kept as text.
 *
 * Blocks: "## " / "### " headings, "- " or "* " bullets, "1. " numbered
 * items, "> " quotes, and paragraphs (blank line between).
 * Inline: **bold** and [text](href).
 */

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'link'; text: string; href: string };

export type Block =
  | { type: 'heading'; level: 2 | 3; id: string; content: Inline[] }
  | { type: 'paragraph'; content: Inline[] }
  | { type: 'list'; ordered: boolean; items: Inline[][] }
  | { type: 'quote'; paragraphs: Inline[][] };

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Only site paths, in-page anchors and https links become links. */
export function isSafeHref(href: string): boolean {
  return /^\/(?!\/)/.test(href) || href.startsWith('#') || /^https:\/\//.test(href);
}

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  const push = (node: Inline) => {
    const prev = out[out.length - 1];
    if (node.type === 'text' && prev?.type === 'text') prev.text += node.text;
    else if (node.type !== 'text' || node.text) out.push(node);
  };
  for (const m of source.matchAll(INLINE)) {
    push({ type: 'text', text: source.slice(last, m.index) });
    if (m[1] !== undefined) push({ type: 'bold', text: m[1] });
    else if (isSafeHref(m[3])) push({ type: 'link', text: m[2], href: m[3] });
    else push({ type: 'text', text: m[2] });
    last = m.index + m[0].length;
  }
  push({ type: 'text', text: source.slice(last) });
  return out;
}

/** "What is a WhatsApp CRM?" -> "what-is-a-whatsapp-crm", for #anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

const plain = (nodes: Inline[]) => nodes.map((n) => n.text).join('');

export function parseMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  const usedIds = new Map<string, number>();
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let quote: string[][] | null = null;

  const flush = () => {
    if (para.length) blocks.push({ type: 'paragraph', content: parseInline(para.join(' ')) });
    if (list) blocks.push({ type: 'list', ordered: list.ordered, items: list.items.map(parseInline) });
    if (quote) {
      const paragraphs = quote.filter((p) => p.length).map((p) => parseInline(p.join(' ')));
      if (paragraphs.length) blocks.push({ type: 'quote', paragraphs });
    }
    para = [];
    list = null;
    quote = null;
  };

  for (const raw of source.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(line);
    if (heading) {
      flush();
      const content = parseInline(heading[2]);
      const base = slugify(plain(content)) || 'section';
      const n = usedIds.get(base) ?? 0;
      usedIds.set(base, n + 1);
      blocks.push({
        type: 'heading',
        level: heading[1].length as 2 | 3,
        id: n ? `${base}-${n + 1}` : base,
        content,
      });
      continue;
    }

    const quoted = /^>\s?(.*)$/.exec(line);
    if (quoted) {
      if (!quote) flush();
      quote ??= [[]];
      if (quoted[1].trim()) quote[quote.length - 1].push(quoted[1].trim());
      else quote.push([]);
      continue;
    }

    const bullet = /^[-*]\s+(.+)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.+)$/.exec(line);
    const item = bullet ?? numbered;
    if (item) {
      const ordered = !bullet;
      if (!list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      list.items.push(item[1]);
      continue;
    }

    // A plain line right after a list item continues that item.
    if (list) {
      list.items[list.items.length - 1] += ` ${line}`;
      continue;
    }
    if (quote) flush();
    para.push(line);
  }
  flush();
  return blocks;
}

/** Words in the body, for the "N min read" label. */
export function wordCount(source: string): number {
  return source
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*\-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Reading time at 200 words a minute, never less than 1. */
export function readingMinutes(source: string): number {
  return Math.max(1, Math.ceil(wordCount(source) / 200));
}

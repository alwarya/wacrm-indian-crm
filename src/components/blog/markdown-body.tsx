import Link from 'next/link';
import type { ReactNode } from 'react';

import { parseMarkdown, type Block, type Inline } from '@/lib/blog/markdown';

const LINK =
  'font-semibold text-primary underline underline-offset-2 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

function renderInline(nodes: Inline[]): ReactNode[] {
  return nodes.map((n, i) => {
    if (n.type === 'bold') return <strong key={i} className="font-semibold text-foreground">{n.text}</strong>;
    if (n.type === 'link') {
      if (n.href.startsWith('https://')) {
        return (
          <a key={i} href={n.href} target="_blank" rel="noopener noreferrer" className={LINK}>
            {n.text}
          </a>
        );
      }
      return (
        <Link key={i} href={n.href} className={LINK}>
          {n.text}
        </Link>
      );
    }
    return n.text;
  });
}

function renderBlock(block: Block, i: number): ReactNode {
  switch (block.type) {
    case 'heading':
      return block.level === 2 ? (
        <h2 key={i} id={block.id} className="mt-10 scroll-mt-6 text-2xl font-bold leading-snug text-foreground">
          {renderInline(block.content)}
        </h2>
      ) : (
        <h3 key={i} id={block.id} className="mt-8 scroll-mt-6 text-lg font-bold leading-snug text-foreground">
          {renderInline(block.content)}
        </h3>
      );
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag key={i} className={`mt-4 space-y-2 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-primary`}>
          {block.items.map((item, j) => (
            <li key={j} className="pl-1">
              {renderInline(item)}
            </li>
          ))}
        </Tag>
      );
    }
    case 'quote':
      return (
        <blockquote key={i} className="mt-3 rounded-r-lg border-l-4 border-primary bg-primary-soft px-4 py-3 text-foreground">
          {block.paragraphs.map((p, j) => (
            <p key={j} className={j ? 'mt-2' : undefined}>
              {renderInline(p)}
            </p>
          ))}
        </blockquote>
      );
    default:
      return (
        <p key={i} className="mt-4">
          {renderInline(block.content)}
        </p>
      );
  }
}

/** A blog post's Markdown body as React elements (no raw HTML). */
export function MarkdownBody({ source }: { source: string }) {
  return (
    <div className="text-[17px] leading-relaxed text-muted-foreground">
      {parseMarkdown(source).map(renderBlock)}
    </div>
  );
}

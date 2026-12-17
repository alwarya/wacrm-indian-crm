import { describe, expect, it } from 'vitest';

import { isSafeHref, parseInline, parseMarkdown, readingMinutes, slugify } from './markdown';

describe('blog markdown', () => {
  it('reads bold text and links inside a line', () => {
    expect(parseInline('Try **FolloUp** at [the demo](/#demo) today.')).toEqual([
      { type: 'text', text: 'Try ' },
      { type: 'bold', text: 'FolloUp' },
      { type: 'text', text: ' at ' },
      { type: 'link', text: 'the demo', href: '/#demo' },
      { type: 'text', text: ' today.' },
    ]);
  });

  it('keeps unsafe links as plain text', () => {
    expect(isSafeHref('javascript:alert(1)')).toBe(false);
    expect(isSafeHref('//evil.example')).toBe(false);
    expect(isSafeHref('http://example.com')).toBe(false);
    expect(isSafeHref('https://example.com')).toBe(true);
    expect(isSafeHref('/pricing')).toBe(true);
    expect(parseInline('[click](javascript:alert(1))')).toEqual([{ type: 'text', text: 'click)' }]);
  });

  it('builds headings with unique anchors, paragraphs, lists and quotes', () => {
    const blocks = parseMarkdown(`
Intro line one
continues here.

## What is it?

- **Shops:** orders
- Clinics

1. First
2. Second

> Hi Priya,
> see you Saturday.

## What is it?
`);
    expect(blocks.map((b) => b.type)).toEqual(['paragraph', 'heading', 'list', 'list', 'quote', 'heading']);
    expect(blocks[0]).toEqual({ type: 'paragraph', content: [{ type: 'text', text: 'Intro line one continues here.' }] });
    expect(blocks[1]).toMatchObject({ level: 2, id: 'what-is-it' });
    expect(blocks[2]).toMatchObject({ ordered: false });
    expect(blocks[3]).toMatchObject({ ordered: true });
    expect(blocks[4]).toEqual({
      type: 'quote',
      paragraphs: [[{ type: 'text', text: 'Hi Priya, see you Saturday.' }]],
    });
    expect(blocks[5]).toMatchObject({ id: 'what-is-it-2' });
  });

  it('makes anchors from any language', () => {
    expect(slugify('WhatsApp CRM kya hai?')).toBe('whatsapp-crm-kya-hai');
    expect(slugify('6 ready follow-up messages')).toBe('6-ready-follow-up-messages');
  });

  it('estimates reading time', () => {
    expect(readingMinutes('word '.repeat(10))).toBe(1);
    expect(readingMinutes('word '.repeat(401))).toBe(3);
  });
});

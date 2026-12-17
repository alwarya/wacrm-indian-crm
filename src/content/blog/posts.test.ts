import { describe, expect, it } from 'vitest';

import { parseMarkdown } from '@/lib/blog/markdown';

import { ALL_POSTS, findPublishedPost, isPublished, publishedPosts, todayInIndia } from './index';

const SITE_ROUTES = ['/', '/features', '/pricing', '/contact', '/blog', '/signup', '/login'];

describe('blog posts', () => {
  it('have unique, URL-safe slugs and valid dates', () => {
    const slugs = ALL_POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of ALL_POSTS) {
      expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(p.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(p.publishedAt))).toBe(false);
      if (p.updatedAt) expect(p.updatedAt >= p.publishedAt).toBe(true);
    }
  });

  it('fit Google: a title under 70 characters and a description of 70 to 160', () => {
    for (const p of ALL_POSTS) {
      expect((p.seoTitle ?? p.title).length).toBeLessThanOrEqual(70);
      expect(p.description.length).toBeGreaterThanOrEqual(70);
      expect(p.description.length).toBeLessThanOrEqual(160);
      expect(p.keywords.length).toBeGreaterThan(0);
    }
  });

  it('start with text, not a repeated title, and link only to real pages', () => {
    const slugs = new Set(ALL_POSTS.map((p) => `/blog/${p.slug}`));
    for (const p of ALL_POSTS) {
      expect(p.body.trim().startsWith('# ')).toBe(false);
      const blocks = parseMarkdown(p.body);
      const nodes = blocks.flatMap((b) =>
        b.type === 'list' ? b.items.flat() : b.type === 'quote' ? b.paragraphs.flat() : b.content
      );
      for (const n of nodes) {
        if (n.type !== 'link' || !n.href.startsWith('/')) continue;
        const path = n.href.split('#')[0] || '/';
        expect(SITE_ROUTES.includes(path) || slugs.has(path), `${p.slug} links to ${n.href}`).toBe(true);
      }
    }
  });

  it('stay hidden until their day in India', () => {
    const post = ALL_POSTS[0];
    const day = new Date(`${post.publishedAt}T00:00:00+05:30`);
    expect(isPublished(post, new Date(day.getTime() - 60_000))).toBe(false);
    expect(isPublished(post, day)).toBe(true);
    expect(findPublishedPost(post.slug, new Date(day.getTime() - 60_000))).toBeUndefined();
    expect(findPublishedPost(post.slug, day)).toBe(post);
    expect(todayInIndia(new Date('2026-12-20T19:00:00Z'))).toBe('2026-12-21');
  });

  it('list newest first', () => {
    const all = publishedPosts(new Date('2100-01-01T00:00:00Z'));
    expect(all).toHaveLength(ALL_POSTS.length);
    const dates = all.map((p) => p.publishedAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

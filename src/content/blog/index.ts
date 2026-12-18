import type { BlogPost } from '@/lib/blog/types';

import { post as whatsappCrmSmallBusinessIndia } from './whatsapp-crm-small-business-india';
import { post as whatsappFollowUpMessages } from './whatsapp-follow-up-messages';

/**
 * Every blog post, in any order. To add one, copy a post file in this
 * folder, give it a new slug, and add it here. See README.md.
 */
export const ALL_POSTS: readonly BlogPost[] = [
  whatsappCrmSmallBusinessIndia,
  whatsappFollowUpMessages,
];

/** Today's date in India, YYYY-MM-DD, so posts go live at midnight IST. */
export function todayInIndia(now: Date = new Date()): string {
  return new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

export function isPublished(post: BlogPost, now: Date = new Date()): boolean {
  return post.publishedAt <= todayInIndia(now);
}

/** Live posts, newest first. */
export function publishedPosts(now: Date = new Date()): BlogPost[] {
  return ALL_POSTS.filter((p) => isPublished(p, now)).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

/** A live post by slug, or undefined (also for one not yet published). */
export function findPublishedPost(slug: string, now: Date = new Date()): BlogPost | undefined {
  return publishedPosts(now).find((p) => p.slug === slug);
}

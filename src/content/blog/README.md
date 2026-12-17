# Blog posts

Each post is one TypeScript file in this folder. The blog index (`/blog`), the
post page (`/blog/<slug>`), the sitemap and the structured data all read from
the list in `index.ts`, so a post needs no other wiring.

## Add a post

1. Copy one of the existing post files and rename it to the new slug, for
   example `gst-invoice-reminders.ts`.
2. Fill in the fields (see `src/lib/blog/types.ts`):
   - `slug`: lower case words joined by hyphens. It becomes the URL.
   - `title`: the heading on the page.
   - `seoTitle` (optional): the browser tab and Google title, 70 characters at most.
   - `description`: one or two sentences, 70 to 160 characters. Google shows it
     under the title.
   - `publishedAt`: `YYYY-MM-DD`, India time. A date in the future keeps the
     post hidden (no listing, 404, not in the sitemap) until that day, so you
     can merge a post early and let it go live on its date.
   - `updatedAt` (optional): set it when you change a live post.
   - `keywords`: the few searches the post answers.
   - `body`: the post in simple Markdown (below). Don't start with a `# ` title;
     the page adds it.
3. Import the post in `index.ts` and add it to `ALL_POSTS`.
4. Run `npx vitest run src/content src/lib/blog`. The tests check the lengths,
   the dates and that every link in the body goes to a real page.

## Markdown that works

- `## Heading` and `### Smaller heading`
- Paragraphs separated by a blank line
- `- item` lists and `1. item` lists
- `> quote` blocks (used for ready-to-copy messages)
- `**bold**` and `[link text](/pricing)`

Links can go to a page on the site (`/pricing`, `/#demo`, `/blog/<slug>`) or to
an `https://` address. Anything else shows as plain text. Raw HTML isn't
supported.

## Keep posts true

Only describe what FolloUp does today, and link to `/pricing` rather than
writing a price into a post, so posts don't go stale when plans change.

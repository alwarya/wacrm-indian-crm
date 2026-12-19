import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { publishedPosts } from "@/content/blog";
import { jsonLd, postalAddress, schemaPhone, whatsappUrl } from "./site";

describe("SEO helpers", () => {
  it("formats the business phone for schema.org and wa.me", () => {
    expect(schemaPhone()).toBe("+91-9699626418");
    expect(whatsappUrl()).toBe("https://wa.me/919699626418");
  });

  it("splits the registered address into PostalAddress parts", () => {
    expect(postalAddress()).toMatchObject({
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      postalCode: "440027",
      addressCountry: "IN",
    });
  });

  it("escapes < so JSON-LD cannot close its script tag", () => {
    expect(jsonLd({ a: "</script>" })).not.toContain("</script>");
  });

  it("lists every public page, with a last-modified date, in the sitemap", () => {
    const entries = sitemap().filter((e) => !new URL(e.url).pathname.startsWith("/blog/"));
    expect(entries.map((e) => new URL(e.url).pathname)).toEqual([
      "/",
      "/features",
      "/pricing",
      "/blog",
      "/kaka",
      "/skillup",
      "/skillup/lesson-1",
      "/skillup/lesson-2",
      "/skillup/lesson-3",
      "/skillup/lesson-4",
      "/skillup/lesson-5",
      "/skillup/whatsapp-api/app-limit",
      "/skillup/whatsapp-api/api-vs-app",
      "/skillup/whatsapp-api/messaging-limit",
      "/skillup/whatsapp-api/why-verification",
      "/skillup/whatsapp-api/meta-charges",
      "/skillup/whatsapp-api/app-or-api",
      "/skillup/broadcast-sales/why-broadcast-fails",
      "/skillup/broadcast-sales/right-customer-list",
      "/skillup/broadcast-sales/offer-that-works",
      "/skillup/broadcast-sales/right-time",
      "/skillup/broadcast-sales/template-approval",
      "/skillup/broadcast-sales/measure-result",
      "/skillup/appointment-reminder/cost-of-no-show",
      "/skillup/appointment-reminder/when-to-remind",
      "/skillup/appointment-reminder/confirm-or-cancel",
      "/skillup/appointment-reminder/payment-reminder",
      "/skillup/appointment-reminder/setup-flow",
      "/skillup/winback-customers/old-customer-gold",
      "/skillup/winback-customers/who-stopped-coming",
      "/skillup/winback-customers/winback-message",
      "/skillup/winback-customers/discount-trap",
      "/skillup/winback-customers/monthly-winback-plan",
      "/contact",
      "/terms",
      "/privacy",
      "/refund-policy",
      "/data-deletion",
    ]);
    for (const e of entries) expect(e.lastModified).toBeInstanceOf(Date);
  });

  it("adds live blog posts to the sitemap with their own dates", () => {
    const posts = sitemap().filter((e) => new URL(e.url).pathname.startsWith("/blog/"));
    for (const e of posts) expect(e.lastModified).toBeInstanceOf(Date);
    expect(posts.length).toBe(publishedPosts().length);
  });

  it("points robots.txt at the sitemap and keeps app pages crawlable for noindex", () => {
    const r = robots();
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules.map((x) => x.userAgent)).toEqual(expect.arrayContaining(["Googlebot", "Bingbot"]));
    for (const rule of rules) expect(rule.disallow).not.toContain("/dashboard");
  });
});

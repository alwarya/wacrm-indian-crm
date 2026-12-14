import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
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

  it("lists only public marketing pages in the sitemap", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    expect(urls).toEqual(["/", "/features", "/pricing", "/contact"]);
  });

  it("points robots.txt at the sitemap and keeps app pages crawlable for noindex", () => {
    const r = robots();
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules.map((x) => x.userAgent)).toEqual(expect.arrayContaining(["Googlebot", "Bingbot"]));
    for (const rule of rules) expect(rule.disallow).not.toContain("/dashboard");
  });
});

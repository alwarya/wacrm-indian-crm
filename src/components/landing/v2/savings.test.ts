import { describe, expect, it } from "vitest";

import copy from "./copy.json";
import { LANDING_V2_MARKUP } from "./markup";
import { CHAT_STEPS, DEFAULT_CHATS, inr, savingsFor } from "./savings";

describe("landing savings calculator", () => {
  it("offers the five chat steps with 5,000 as the default", () => {
    expect(CHAT_STEPS).toEqual([500, 1000, 2500, 5000, 10000]);
    expect(DEFAULT_CHATS).toBe(5000);
  });

  it("works out 500 chats", () => {
    expect(savingsFor(500)).toEqual({ other: 2674, folloup: 499, monthly: 2175, yearly: 26100 });
  });

  it("works out 5,000 chats", () => {
    expect(savingsFor(5000)).toEqual({ other: 4249, folloup: 499, monthly: 3750, yearly: 45000 });
  });

  it("works out 10,000 chats", () => {
    expect(savingsFor(10000)).toEqual({ other: 5999, folloup: 499, monthly: 5500, yearly: 66000 });
  });

  it("formats rupees with Indian grouping", () => {
    expect(inr(3750)).toBe("₹3,750");
    expect(inr(66000)).toBe("₹66,000");
    expect(inr(125000)).toBe("₹1,25,000");
  });
});

describe("landing pricing and referral copy", () => {
  const langs = ["en", "hi", "mr"] as const;
  const all = [JSON.stringify(copy), ...langs.map((l) => LANDING_V2_MARKUP[l])].join(" ");

  it("never uses the word loot in any language", () => {
    expect(all).not.toMatch(/loot/i);
    expect(all).not.toContain("लूट");
  });

  it("prerenders the pricing and referral sections in every language", () => {
    for (const l of langs) {
      const html = LANDING_V2_MARKUP[l];
      expect(html).toContain('id="pricing"');
      expect(html).toContain('id="referral"');
      expect(html).toContain("₹3,750");
      expect(html).toContain("₹45,000");
      expect(html).not.toContain("NAGPUR 50");
    }
  });

  it("states the referral share as 10%, never 20%", () => {
    for (const l of langs) {
      const c = copy[l] as Record<string, string>;
      const referral = Object.entries(c)
        .filter(([k]) => k.startsWith("ref"))
        .map(([, v]) => v)
        .join(" ");
      expect(referral).toContain("10%");
      expect(referral).not.toContain("20%");
      expect(referral).toContain("₹998");
    }
  });

  it("has every pricing and referral key in all three languages", () => {
    const keys = Object.keys(copy.en).filter((k) => /^(pr|calc|ref)/.test(k));
    expect(keys.length).toBeGreaterThan(20);
    for (const l of langs) for (const k of keys) expect((copy[l] as Record<string, string>)[k], `${l}.${k}`).toBeTruthy();
  });
});

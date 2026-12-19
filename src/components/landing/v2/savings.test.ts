import { describe, expect, it } from "vitest";

import copy from "./copy.json";
import { LANDING_V2_MARKUP } from "./markup";
import {
  CHAT_STEPS,
  DEFAULT_CHATS,
  DEFAULT_REFERRAL_SHOPS,
  inr,
  PLANS,
  REFERRAL_MONTHLY_INR,
  REFERRAL_SHOP_STEPS,
  REFERRAL_YEARLY_MAX_INR,
  referralMonthly,
  savingPercent,
  savingsFor,
} from "./savings";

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

  it("fills the savings bar by the share saved", () => {
    expect(savingPercent(500)).toBe(81);
    expect(savingPercent(5000)).toBe(88);
    expect(savingPercent(10000)).toBe(92);
  });
});

describe("landing plans and referral math", () => {
  it("prices yearly plans at 12 months, with no yearly discount", () => {
    expect(PLANS.map((p) => [p.name, p.monthly, p.yearly])).toEqual([
      ["Free", 0, 0],
      ["Dukaan", 499, 5988],
      ["Badi Dukaan", 999, 11988],
    ]);
    for (const p of PLANS) expect(p.yearly).toBe(p.monthly * 12);
  });

  it("pays ₹50 flat a shop and up to ₹600 on a yearly plan", () => {
    expect(REFERRAL_MONTHLY_INR).toBe(50);
    expect(REFERRAL_YEARLY_MAX_INR).toBe(600);
    expect(REFERRAL_SHOP_STEPS).toEqual([1, 5, 10, 20]);
    expect(DEFAULT_REFERRAL_SHOPS).toBe(10);
    expect(referralMonthly(10)).toBe(500);
    expect(referralMonthly(20)).toBe(1000);
  });
});

describe("landing pricing and referral copy", () => {
  const langs = ["en", "hi", "mr"] as const;
  const all = [JSON.stringify(copy), ...langs.map((l) => LANDING_V2_MARKUP[l])].join(" ");

  it("never says Muft, a yearly discount or a per-chat price", () => {
    expect(all).not.toMatch(/muft/i);
    expect(all).not.toMatch(/2 months free|2 mahine free|2 महीने फ़्री|2 महिने मोफत/i);
    expect(all).not.toContain("₹0.20");
    expect(all).not.toContain("Kakaji");
    for (const l of langs) expect(LANDING_V2_MARKUP[l]).toContain("₹499/month. Flat.");
    // No GST is charged until FolloUp's GSTIN is added, so no "+ GST" anywhere on the page.
    expect(all).not.toContain("+ GST");
    expect(all).not.toContain("%2B%20GST");
  });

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

  it("states the flat ₹50 / ₹600 referral and no percentage share", () => {
    for (const l of langs) {
      const c = copy[l] as Record<string, string>;
      const referral = Object.entries(c)
        .filter(([k]) => k.startsWith("ref"))
        .map(([, v]) => v)
        .join(" ");
      expect(referral).toContain("₹50");
      expect(referral).toContain("₹600");
      expect(referral).not.toMatch(/\d+%/);
      const html = LANDING_V2_MARKUP[l];
      expect(html).toContain('id="refEarn">₹500<');
      expect(html).toContain('data-n="600">₹600<');
    }
  });

  it("prerenders the plan table with the default 5,000-chat calculator", () => {
    for (const l of langs) {
      const html = LANDING_V2_MARKUP[l];
      expect(html).toContain('<table class="pt">');
      expect(html).toContain('id="calcChats" min="0" max="4" step="1" value="3"');
      expect(html).toContain('id="calcBar" style="width:88%"');
      expect(html).not.toContain("<select");
    }
  });

  it("has every pricing and referral key in all three languages", () => {
    const keys = Object.keys(copy.en).filter((k) => /^(pr|calc|ref)/.test(k));
    expect(keys.length).toBeGreaterThan(20);
    for (const l of langs) for (const k of keys) expect((copy[l] as Record<string, string>)[k], `${l}.${k}`).toBeTruthy();
  });
});

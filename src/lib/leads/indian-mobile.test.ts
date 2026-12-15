import { describe, expect, it } from "vitest";
import { parseIndianMobile, toE164India } from "./indian-mobile";

describe("parseIndianMobile", () => {
  it.each([
    ["9876543210", "9876543210"],
    ["98765 43210", "9876543210"],
    ["+91 98765-43210", "9876543210"],
    ["919876543210", "9876543210"],
    ["09876543210", "9876543210"],
    ["(+91) 6123 456 789", "6123456789"],
  ])("accepts %s", (raw, want) => {
    expect(parseIndianMobile(raw)).toBe(want);
  });

  it.each([
    "",
    "12345",
    "5876543210", // starts with 5
    "98765432101", // 11 digits, no leading 0
    "9999999999",
    "98765abc10",
    "+1 415 555 0100",
    "9".repeat(40),
  ])("rejects %s", (raw) => {
    expect(parseIndianMobile(raw)).toBeNull();
  });

  it("rejects non-strings", () => {
    expect(parseIndianMobile(9876543210)).toBeNull();
    expect(parseIndianMobile(undefined)).toBeNull();
  });

  it("formats E.164", () => {
    expect(toE164India("9876543210")).toBe("+919876543210");
  });
});

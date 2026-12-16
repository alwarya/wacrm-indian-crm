import { describe, expect, it } from "vitest";
import { buildLogoPath, friendlyLogoError } from "./brand-logo";

const USER = "11111111-2222-3333-4444-555555555555";

describe("buildLogoPath", () => {
  it("puts the logo under the user's own folder so the avatars RLS policy (migration 008) accepts it", () => {
    const path = buildLogoPath(USER, "png", "r4nd");
    expect(path).toBe(`${USER}/brand-logo-r4nd.png`);
    expect(path.split("/")[0]).toBe(USER);
    expect(path.startsWith("account-")).toBe(false);
  });

  it("adds an unguessable segment by default", () => {
    const a = buildLogoPath(USER, "jpg");
    const b = buildLogoPath(USER, "jpg");
    expect(a).not.toBe(b);
    expect(a).toMatch(new RegExp(`^${USER}/brand-logo-[0-9a-f]{32}\\.jpg$`));
  });
});

describe("friendlyLogoError", () => {
  it("never shows the raw Postgres RLS text", () => {
    const out = friendlyLogoError(new Error("new row violates row-level security policy"));
    expect(out).not.toMatch(/row-level|policy|violates/i);
    expect(out).toMatch(/couldn't upload/i);
  });

  it("explains size and type problems", () => {
    expect(friendlyLogoError(new Error("The object exceeded the maximum allowed size"))).toMatch(/too big/);
    expect(friendlyLogoError(new Error("mime type image/heic is not supported"))).toMatch(/PNG or JPG/);
  });

  it("explains network failures", () => {
    expect(friendlyLogoError(new TypeError("Load failed"))).toMatch(/internet/);
  });
});

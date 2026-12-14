import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  chatMediaPathFromProxyUrl,
  chatMediaPathFromUrl,
  chatMediaProxyUrl,
  displayMediaUrl,
} from "./chat-media-url";

const SB = "https://abc.supabase.co";
const PATH = "account-a1/0123abcd/1700000000000-photo.jpg";
const PUBLIC = `${SB}/storage/v1/object/public/chat-media/${PATH}`;

describe("chat-media URL helpers", () => {
  beforeEach(() => vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", SB));
  afterEach(() => vi.unstubAllEnvs());

  it("reads the object path from a stored public URL", () => {
    expect(chatMediaPathFromUrl(PUBLIC)).toBe(PATH);
  });

  it("reads the path from a signed URL and drops the token", () => {
    expect(
      chatMediaPathFromUrl(`${SB}/storage/v1/object/sign/chat-media/${PATH}?token=x`),
    ).toBe(PATH);
  });

  it("decodes escaped characters in the path", () => {
    expect(
      chatMediaPathFromUrl(`${SB}/storage/v1/object/public/chat-media/account-a1/my%20file.pdf`),
    ).toBe("account-a1/my file.pdf");
  });

  it("ignores other buckets, other hosts and non-URLs", () => {
    expect(chatMediaPathFromUrl(`${SB}/storage/v1/object/public/avatars/${PATH}`)).toBeNull();
    expect(
      chatMediaPathFromUrl(`https://evil.example/storage/v1/object/public/chat-media/${PATH}`),
    ).toBeNull();
    expect(chatMediaPathFromUrl("/api/whatsapp/media/123")).toBeNull();
    expect(chatMediaPathFromUrl("/api/demo/file?path=x")).toBeNull();
    expect(chatMediaPathFromUrl(undefined)).toBeNull();
  });

  it("resolves dot segments the way the URL does, and refuses raw ones", () => {
    // The URL parser resolves `%2e%2e`, so this URL really names
    // account-b2's object; the account check then refuses it.
    expect(
      chatMediaPathFromUrl(`${SB}/storage/v1/object/public/chat-media/account-a1/%2e%2e/account-b2/x.jpg`),
    ).toBe("account-b2/x.jpg");
    expect(chatMediaPathFromProxyUrl("/api/media/chat-media/account-a1/%2E%2E/x.jpg")).toBeNull();
    expect(chatMediaPathFromProxyUrl("/api/media/chat-media/account-a1//x.jpg")).toBeNull();
  });

  it("maps a stored URL to the proxy and back", () => {
    const proxy = displayMediaUrl(PUBLIC);
    expect(proxy).toBe(`/api/media/chat-media/${PATH}`);
    expect(chatMediaPathFromProxyUrl(proxy)).toBe(PATH);
  });

  it("encodes each segment in the proxy URL", () => {
    expect(chatMediaProxyUrl("account-a1/my file#1.pdf")).toBe(
      "/api/media/chat-media/account-a1/my%20file%231.pdf",
    );
    expect(chatMediaPathFromProxyUrl("/api/media/chat-media/account-a1/my%20file%231.pdf")).toBe(
      "account-a1/my file#1.pdf",
    );
  });

  it("leaves every other URL unchanged and is idempotent", () => {
    expect(displayMediaUrl("/api/whatsapp/media/123")).toBe("/api/whatsapp/media/123");
    expect(displayMediaUrl("https://cdn.example.com/a.jpg")).toBe("https://cdn.example.com/a.jpg");
    const once = displayMediaUrl(PUBLIC);
    expect(displayMediaUrl(once)).toBe(once);
    expect(displayMediaUrl(undefined)).toBeUndefined();
  });
});

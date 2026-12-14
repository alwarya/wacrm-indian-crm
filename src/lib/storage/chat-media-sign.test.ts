import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/automations/admin-client", () => ({
  supabaseAdmin: vi.fn(() => {
    throw new Error("admin client must not be used for non chat-media URLs");
  }),
}));

import {
  ChatMediaAccessError,
  META_FETCH_URL_TTL_SECONDS,
  signChatMediaLinks,
  signChatMediaUrl,
} from "./chat-media-sign";

const SB = "https://abc.supabase.co";
const OWN = `${SB}/storage/v1/object/public/chat-media/account-acc-1/r/photo.jpg`;
const OTHER = `${SB}/storage/v1/object/public/chat-media/account-acc-2/r/photo.jpg`;

function signer() {
  const createSignedUrl = vi.fn(async (path: string, ttl: number) => ({
    data: { signedUrl: `${SB}/storage/v1/object/sign/chat-media/${path}?token=t&ttl=${ttl}` },
    error: null,
  }));
  const from = vi.fn(() => ({ createSignedUrl }));
  return { client: { storage: { from } }, from, createSignedUrl };
}

describe("signChatMediaUrl", () => {
  beforeEach(() => vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", SB));
  afterEach(() => vi.unstubAllEnvs());

  it("signs this account's object in the chat-media bucket", async () => {
    const s = signer();
    const url = await signChatMediaUrl(OWN, "acc-1", undefined, s.client);
    expect(s.from).toHaveBeenCalledWith("chat-media");
    expect(s.createSignedUrl).toHaveBeenCalledWith(
      "account-acc-1/r/photo.jpg",
      META_FETCH_URL_TTL_SECONDS,
    );
    expect(url).toContain("/object/sign/chat-media/account-acc-1/r/photo.jpg?token=t");
  });

  it("refuses another account's object without signing it", async () => {
    const s = signer();
    await expect(signChatMediaUrl(OTHER, "acc-1", undefined, s.client)).rejects.toBeInstanceOf(
      ChatMediaAccessError,
    );
    expect(s.createSignedUrl).not.toHaveBeenCalled();
  });

  it("returns other URLs unchanged without touching storage", async () => {
    await expect(signChatMediaUrl("https://cdn.example.com/a.jpg", "acc-1")).resolves.toBe(
      "https://cdn.example.com/a.jpg",
    );
  });

  it("throws when storage can't sign", async () => {
    const client = {
      storage: {
        from: () => ({
          createSignedUrl: async () => ({ data: null, error: { message: "Object not found" } }),
        }),
      },
    };
    await expect(signChatMediaUrl(OWN, "acc-1", undefined, client)).rejects.toThrow(
      /Object not found/,
    );
  });
});

describe("signChatMediaLinks", () => {
  beforeEach(() => vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", SB));
  afterEach(() => vi.unstubAllEnvs());

  it("signs nested link fields and leaves the rest alone", async () => {
    const s = signer();
    type Param = { type: string; text?: string; image?: { link: string } };
    const components: Array<{ type: string; parameters: Param[] }> = [
      { type: "header", parameters: [{ type: "image", image: { link: OWN } }] },
      { type: "body", parameters: [{ type: "text", text: OWN }] },
      { type: "button", parameters: [{ type: "text", text: "x" }] },
    ];
    const out = await signChatMediaLinks(components, "acc-1", s.client);
    expect(out[0].parameters[0].image?.link).toContain("/object/sign/chat-media/");
    // Only `link` keys are signed; text that happens to be a URL is not.
    expect(out[1].parameters[0].text).toBe(OWN);
    expect(out[2]).toEqual(components[2]);
    // Input untouched.
    expect(components[0].parameters[0].image?.link).toBe(OWN);
  });

  it("refuses a header link from another account", async () => {
    const s = signer();
    await expect(
      signChatMediaLinks([{ image: { link: OTHER } }], "acc-1", s.client),
    ).rejects.toBeInstanceOf(ChatMediaAccessError);
  });
});

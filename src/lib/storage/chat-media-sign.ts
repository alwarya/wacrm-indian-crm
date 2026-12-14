import { supabaseAdmin } from "@/lib/automations/admin-client";
import {
  CHAT_MEDIA_BUCKET,
  chatMediaAccountFolder,
  chatMediaPathFromUrl,
} from "./chat-media-url";

/**
 * Server-only signing for `chat-media` URLs (see `./chat-media-url`).
 *
 * Meta fetches a media `link` when the message is sent, so a short TTL is
 * enough. Signing uses the service role, so the path's account folder is
 * checked against the sender's account first: a stored URL can come from
 * a request body (API, templates, broadcasts), and without that check a
 * caller who knew another account's path could have it signed.
 */

/** Long enough for Meta's fetch, including its retries. */
export const META_FETCH_URL_TTL_SECONDS = 60 * 60;

export class ChatMediaAccessError extends Error {
  constructor() {
    super("This media file belongs to another account.");
    this.name = "ChatMediaAccessError";
  }
}

interface StorageSigner {
  storage: {
    from(bucket: string): {
      createSignedUrl(
        path: string,
        expiresIn: number,
      ): Promise<{
        data: { signedUrl: string } | null;
        error: { message: string } | null;
      }>;
    };
  };
}

/**
 * Signed URL for a stored `chat-media` URL, or the URL unchanged when it
 * isn't one. Throws `ChatMediaAccessError` for another account's object.
 */
export async function signChatMediaUrl(
  url: string,
  accountId: string,
  ttlSeconds: number = META_FETCH_URL_TTL_SECONDS,
  client?: StorageSigner,
): Promise<string> {
  const path = chatMediaPathFromUrl(url);
  if (!path) return url;
  if (chatMediaAccountFolder(path) !== `account-${accountId}`) {
    throw new ChatMediaAccessError();
  }
  const signer = client ?? (supabaseAdmin() as unknown as StorageSigner);
  const { data, error } = await signer.storage
    .from(CHAT_MEDIA_BUCKET)
    .createSignedUrl(path, ttlSeconds);
  if (error || !data?.signedUrl) {
    throw new Error(
      `Could not sign media URL: ${error?.message ?? "no URL returned"}`,
    );
  }
  return data.signedUrl;
}

/**
 * Sign every `link` string in a Meta message payload (media messages and
 * media template headers). Returns a copy; the input isn't changed.
 */
export async function signChatMediaLinks<T>(
  payload: T,
  accountId: string,
  client?: StorageSigner,
): Promise<T> {
  const walk = async (node: unknown): Promise<unknown> => {
    if (Array.isArray(node)) return Promise.all(node.map(walk));
    if (node && typeof node === "object") {
      const out: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(node)) {
        out[key] =
          key === "link" && typeof value === "string"
            ? await signChatMediaUrl(
                value,
                accountId,
                META_FETCH_URL_TTL_SECONDS,
                client,
              )
            : await walk(value);
      }
      return out;
    }
    return node;
  };
  return (await walk(payload)) as T;
}

/** A `MediaLinkSigner` for `@/lib/whatsapp/meta-api` sends from this account. */
export function chatMediaLinkSigner(
  accountId: string,
): (link: string) => Promise<string> {
  return (link) => signChatMediaUrl(link, accountId);
}

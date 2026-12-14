/**
 * Helpers for `chat-media` object URLs. Pure and safe to import from the
 * browser.
 *
 * The bucket is private (migration 077). Rows still store the URL the
 * upload returned (`…/storage/v1/object/public/chat-media/<path>`), so
 * older rows and new rows look the same. That stored URL is only a
 * reference now. To use it:
 *
 *   - the browser goes through `/api/media/chat-media/<path>`
 *     (`displayMediaUrl`), which checks the session and redirects to a
 *     short-lived signed URL;
 *   - the server signs it before Meta fetches it
 *     (`@/lib/storage/chat-media-sign`).
 */

export const CHAT_MEDIA_BUCKET = "chat-media";

/** Same-origin route that redirects a signed-in member to a signed URL. */
export const CHAT_MEDIA_PROXY_PREFIX = `/api/media/${CHAT_MEDIA_BUCKET}/`;

const STORAGE_PATH_RE = new RegExp(
  `^/storage/v1/object/(?:public|sign|authenticated)/${CHAT_MEDIA_BUCKET}/(.+)$`,
);

function configuredSupabaseOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

/**
 * True when every segment is a plain name: no empty, `.` or `..` segment
 * and no backslash. Storage keys we write never contain those.
 */
function isSafeObjectPath(path: string): boolean {
  if (!path || path.includes("\\")) return false;
  return path
    .split("/")
    .every((seg) => seg !== "" && seg !== "." && seg !== "..");
}

/**
 * The object path inside `chat-media` for a stored Supabase URL, or null
 * when the URL isn't one (inbound proxy URLs, demo URLs, other buckets,
 * other hosts). Query strings (an old signed token) are dropped.
 */
export function chatMediaPathFromUrl(
  url: string | null | undefined,
): string | null {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  const origin = configuredSupabaseOrigin();
  if (origin && parsed.origin !== origin) return null;
  const match = STORAGE_PATH_RE.exec(parsed.pathname);
  if (!match) return null;
  let path: string;
  try {
    path = decodeURIComponent(match[1]);
  } catch {
    return null;
  }
  return isSafeObjectPath(path) ? path : null;
}

/** Object path from a `/api/media/chat-media/<path>` proxy URL, or null. */
export function chatMediaPathFromProxyUrl(url: string): string | null {
  if (!url.startsWith(CHAT_MEDIA_PROXY_PREFIX)) return null;
  const rest = url.slice(CHAT_MEDIA_PROXY_PREFIX.length).split(/[?#]/)[0];
  try {
    const path = rest
      .split("/")
      .map((seg) => decodeURIComponent(seg))
      .join("/");
    return isSafeObjectPath(path) ? path : null;
  } catch {
    return null;
  }
}

/** Same-origin proxy URL for an object path. */
export function chatMediaProxyUrl(path: string): string {
  return (
    CHAT_MEDIA_PROXY_PREFIX +
    path
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/")
  );
}

/**
 * URL the browser should load for a stored media URL. A `chat-media`
 * Supabase URL becomes the proxy URL; anything else (inbound proxy URLs,
 * demo URLs, other buckets, external links) is returned unchanged.
 * Idempotent: a proxy URL maps to itself.
 */
export function displayMediaUrl(url: string): string;
export function displayMediaUrl(url: string | null | undefined): string | undefined;
export function displayMediaUrl(
  url: string | null | undefined,
): string | undefined {
  if (!url) return url ?? undefined;
  const path = chatMediaPathFromUrl(url);
  return path ? chatMediaProxyUrl(path) : url;
}

/** The `account-<id>` folder a chat-media object path belongs to. */
export function chatMediaAccountFolder(path: string): string {
  return path.split("/")[0] ?? "";
}

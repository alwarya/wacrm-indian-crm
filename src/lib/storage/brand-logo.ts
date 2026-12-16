import { createClient } from "@/lib/supabase/client";
import { randomPathSegment } from "./upload-media";

/**
 * Brand logo upload (Settings → Business branding).
 *
 * The logo lives in the public `avatars` bucket. That bucket's write policy
 * (migration 008) only accepts paths whose FIRST folder is the uploader's
 * auth.uid(), so the logo must go under `<user id>/…`. Using the
 * `account-<id>/…` convention of chat-media/flow-media here is what made
 * every upload fail with "new row violates row-level security policy".
 */

/** Largest photo we try to shrink in the browser. Bigger files are refused up front. */
export const LOGO_INPUT_MAX_BYTES = 25 * 1024 * 1024;
/** The avatars bucket's own limit (migration 008). */
export const LOGO_BUCKET_MAX_BYTES = 2 * 1024 * 1024;
/** Longest side of the stored logo. Logos show at 40–96 px, so 512 is plenty. */
export const LOGO_MAX_SIDE = 512;

export function buildLogoPath(
  userId: string,
  ext: "png" | "jpg",
  randomSegment: string = randomPathSegment(),
): string {
  return `${userId}/brand-logo-${randomSegment}.${ext}`;
}

/** Turn a raw Storage/Postgres error into words a shop owner can act on. Never returns the raw text. */
export function friendlyLogoError(raw: unknown): string {
  const msg = (raw instanceof Error ? raw.message : String(raw ?? "")).toLowerCase();
  if (msg.includes("too large") || msg.includes("exceeded") || msg.includes("413") || msg.includes("payload")) {
    return "This photo is too big. Please pick a smaller image.";
  }
  if (msg.includes("mime") || msg.includes("not supported") || msg.includes("invalid_mime")) {
    return "This file type isn't supported. Please pick a PNG or JPG image.";
  }
  if (msg.includes("jwt") || msg.includes("not signed in") || msg.includes("unauthorized")) {
    return "Your login has expired. Please sign in again and retry.";
  }
  if (msg.includes("failed to fetch") || msg.includes("network") || msg.includes("load failed")) {
    return "Couldn't reach the server. Check your internet and try again.";
  }
  return "Couldn't upload the logo. Please try again, or paste a logo link below.";
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}

/**
 * Shrink a (phone) photo to at most LOGO_MAX_SIDE px and re-encode it, so a
 * 5 MB camera JPEG or an iPhone HEIC becomes a small PNG/JPG the bucket
 * accepts. PNG/WebP/GIF sources stay PNG to keep transparency.
 */
export async function shrinkLogo(file: File): Promise<{ blob: Blob; ext: "png" | "jpg" }> {
  const img = await loadImage(file);
  const scale = Math.min(1, LOGO_MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("decode");
  const keepAlpha = /png|webp|gif/.test(file.type);
  if (!keepAlpha) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  const type = keepAlpha ? "image/png" : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.9));
  if (!blob) throw new Error("decode");
  return { blob, ext: keepAlpha ? "png" : "jpg" };
}

/** Upload the logo and return its public URL. Throws an Error whose message is already user-friendly. */
export async function uploadBrandLogo(file: File): Promise<string> {
  if (file.size > LOGO_INPUT_MAX_BYTES) {
    throw new Error("This photo is too big (over 25 MB). Please pick a smaller image.");
  }
  let shrunk: { blob: Blob; ext: "png" | "jpg" };
  try {
    shrunk = await shrinkLogo(file);
  } catch {
    throw new Error("Couldn't open this image. Please pick a PNG or JPG file.");
  }
  if (shrunk.blob.size > LOGO_BUCKET_MAX_BYTES) {
    throw new Error("This photo is too big. Please pick a smaller image.");
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error(friendlyLogoError("not signed in"));

  const path = buildLogoPath(user.id, shrunk.ext);
  const { error } = await supabase.storage.from("avatars").upload(path, shrunk.blob, {
    cacheControl: "3600",
    upsert: false,
    contentType: shrunk.ext === "png" ? "image/png" : "image/jpeg",
  });
  if (error) {
    console.error("[brand-logo] upload failed", error);
    throw new Error(friendlyLogoError(error));
  }
  return supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
}

"use client";

import { useLocale } from "next-intl";

/**
 * Consistent Kakaji avatar used everywhere on FolloUp:
 * a warm orange circle with "क" (Hindi/Marathi) or "K" (English).
 */
export function KakajiAvatar({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const locale = useLocale();
  const glyph = locale === "hi" || locale === "mr" ? "क" : "K";
  const sizeClass =
    size === "sm"
      ? "size-7 text-xs"
      : size === "lg"
        ? "size-11 text-lg"
        : "size-9 text-sm";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#e87a1e] font-bold text-white shadow-xs ${sizeClass} ${className}`}
    >
      {glyph}
    </span>
  );
}

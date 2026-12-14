import { cn } from "@/lib/utils";

/**
 * FolloUp brand logo. The files in public/brand/ are vector traces of
 * the official logo pack (speech bubble with the follow-up arrow, double
 * tick and orange dot; "FolloUp" wordmark in #086054).
 *
 * - `full`: bubble + wordmark, for headers with room.
 * - `mark`: the bubble alone, for tight spots.
 * `onDark` switches the wordmark to white for dark backgrounds.
 *
 * Size it with a height class (e.g. `h-8`); the width follows.
 */
export function BrandLogo({
  variant = "full",
  onDark = false,
  className,
  alt = "FolloUp",
}: {
  variant?: "full" | "mark";
  onDark?: boolean;
  className?: string;
  /** Pass "" when a visible brand name sits next to the logo. */
  alt?: string;
}) {
  const src =
    variant === "mark"
      ? "/brand/folloup-mark.svg"
      : onDark
        ? "/brand/folloup-logo-white.svg"
        : "/brand/folloup-logo.svg";
  // Intrinsic ratios of the SVGs, so the browser reserves space (no layout shift).
  const [w, h] = variant === "mark" ? [818, 818] : [2456, 818];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed
    <img src={src} alt={alt} width={w} height={h} className={cn("block w-auto shrink-0", className)} />
  );
}

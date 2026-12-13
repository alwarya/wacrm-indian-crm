import Link from "next/link";
import { Lock } from "lucide-react";

/** Placeholder card for a feature that needs a paid plan. */
export function LockedFeatureCard({
  title,
  description,
  cta,
  href = "/billing",
}: {
  title: string;
  description: string;
  cta: string;
  href?: string;
}) {
  return (
    <article className="flex flex-col items-center rounded-2xl border-2 border-dashed border-border bg-[#fbfcfc] p-6 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Lock className="size-5" aria-hidden />
      </span>
      <h2 className="mt-3 text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <Link
        href={href}
        className="mt-5 inline-flex h-11 items-center justify-center rounded-lg border-[1.5px] border-primary px-5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {cta}
      </Link>
    </article>
  );
}

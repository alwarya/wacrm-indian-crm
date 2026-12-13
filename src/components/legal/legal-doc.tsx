import type { ReactNode } from "react";

import { BUSINESS } from "@/lib/legal/business";

/** Shared typography for a policy page. Policy text is English only. */
export function LegalDoc({ title, children }: { title: string; children: ReactNode }) {
  const updated = new Date(`${BUSINESS.policiesUpdated}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] sm:p-8">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      <p className="mt-1 text-[13px] text-muted-foreground">Last updated: {updated}</p>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-foreground [&_h2]:mt-8 [&_h2]:text-base [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </article>
  );
}

/** A labelled contact line, hidden when the value isn't filled in. */
export function ContactLine({ label, value, href }: { label: string; value: string; href?: string }) {
  if (!value) return null;
  return (
    <p>
      <span className="font-semibold">{label}: </span>
      {href ? (
        <a href={href} className="text-primary underline">
          {value}
        </a>
      ) : (
        value
      )}
    </p>
  );
}

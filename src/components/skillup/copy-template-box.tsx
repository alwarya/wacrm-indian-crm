"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Copyable WhatsApp message template box for SkillUp lessons.
 */
export function CopyTemplateBox({
  label,
  template,
  copyLabel,
  copiedLabel,
}: {
  label: string;
  template: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(template);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked in restricted contexts */
    }
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-primary-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-primary" aria-hidden />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>
      <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed text-foreground">
        {template}
      </pre>
    </div>
  );
}

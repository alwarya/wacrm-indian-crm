"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Rocket, X } from "lucide-react";
import { useTranslations } from "next-intl";

const KEY = "folloup.contacts-getting-started.dismissed";

/** Dismissible three-way "where do I start" card for an empty-ish Contacts page. */
export function ContactsGettingStarted({ onImport, onAdd }: { onImport: () => void; onAdd: () => void }) {
  const t = useTranslations("Contacts.gettingStarted");
  const storedDismissed = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return window.localStorage.getItem(KEY) === "1";
      } catch {
        return false;
      }
    },
    () => true,
  );
  const [dismissed, setHidden] = useState(false);
  if (dismissed || storedDismissed) return null;
  const btn =
    "inline-flex h-10 cursor-pointer items-center rounded-lg border-[1.5px] border-primary bg-card px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section className="relative rounded-2xl border border-dashed border-primary/50 bg-[#eaf4f1] dark:bg-primary-soft p-5">
      <button
        type="button"
        aria-label={t("dismiss")}
        onClick={() => {
          setHidden(true);
          try {
            window.localStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
        }}
        className="absolute right-3 top-3 flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden />
      </button>
      <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
        <Rocket className="size-5 text-primary" aria-hidden />
        {t("title")}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">{t("desc")}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onImport} className={btn}>
          {t("import")}
        </button>
        <button type="button" onClick={onAdd} className={btn}>
          {t("add")}
        </button>
        <Link href="/settings?tab=lead-sources" className={btn}>
          {t("qr")}
        </Link>
      </div>
    </section>
  );
}

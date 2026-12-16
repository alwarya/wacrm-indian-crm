"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, Info, MessageCircle, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useWhatsAppHealth } from "@/hooks/use-whatsapp-health";

const DISMISS_KEY = "folloup.connect-modal.dismissed";
const GUIDE_URL = "https://developers.facebook.com/docs/whatsapp/cloud-api/get-started";

function wasDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Popup shown on the dashboard while no WhatsApp number is connected. It is
 * shown once per browser (closing it is remembered); the inline card on the page stays as the way
 * back in. Everything here uses the official Cloud API set-up in Settings.
 */
export function ConnectWhatsAppModal() {
  const t = useTranslations("Dashboard.connect");
  const health = useWhatsAppHealth();
  const storedClosed = useSyncExternalStore(
    () => () => {},
    wasDismissed,
    () => true,
  );
  const [closedNow, setClosed] = useState(false);
  const closed = closedNow || storedClosed;

  const open = health?.state === "disconnected" && !closed;

  function close() {
    setClosed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore: the popup just returns on the next visit */
    }
  }

  const [wabaId, setWabaId] = useState("");
  const [phoneNumberId, setPhoneNumberId] = useState("");
  const idsValid = (v: string) => v === "" || /^\d+$/.test(v.trim());
  const invalid = !idsValid(wabaId) || !idsValid(phoneNumberId);

  function saveIds() {
    try {
      window.sessionStorage.setItem(
        "folloup.connect-prefill",
        JSON.stringify({ wabaId: wabaId.trim(), phoneNumberId: phoneNumberId.trim() }),
      );
    } catch {
      /* ignore: Settings just opens empty */
    }
    close();
  }

  const steps = ["step1", "step2", "step3"] as const;

  return (
    <Dialog open={open} onOpenChange={(next) => (!next ? close() : undefined)}>
      {/* Header stays pinned (with its close button) and only the body
          scrolls, so on a short phone screen the X is always reachable. */}
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl"
      >
        <div className="relative flex shrink-0 items-center gap-4 bg-[#023d39] px-5 py-5 pr-14 text-white sm:px-7 sm:py-7">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary sm:size-12">
            <MessageCircle className="size-6" strokeWidth={1.5} aria-hidden />
          </span>
          <div className="min-w-0">
            <DialogTitle className="text-xl sm:text-2xl">{t("title")}</DialogTitle>
            <DialogDescription className="mt-1 text-sm text-white/80 sm:text-[15px]">{t("subtitle")}</DialogDescription>
          </div>
          <DialogClose
            aria-label={t("close")}
            className="absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="size-5" aria-hidden />
          </DialogClose>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
          <h3 className="text-lg font-bold text-foreground sm:text-xl">{t("setupHeading")}</h3>
          <div className="mt-4 rounded-xl border border-dashed border-primary/50 bg-[#eaf4f1] dark:bg-primary-soft px-5 py-4">
            <p className="mb-2 flex items-center gap-2 text-[15px] font-bold text-foreground">
              <Info className="size-4 text-primary" aria-hidden />
              {t("stepsTitle")}
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground marker:font-semibold marker:text-primary">
              {steps.map((k) => (
                <li key={k}>{t(k)}</li>
              ))}
            </ol>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-foreground">
              {t("wabaIdLabel")}
              <Input
                inputMode="numeric"
                value={wabaId}
                onChange={(e) => setWabaId(e.target.value)}
                placeholder={t("wabaIdPlaceholder")}
                aria-invalid={!idsValid(wabaId)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-foreground">
              {t("phoneIdLabel")}
              <Input
                inputMode="numeric"
                value={phoneNumberId}
                onChange={(e) => setPhoneNumberId(e.target.value)}
                placeholder={t("phoneIdPlaceholder")}
                aria-invalid={!idsValid(phoneNumberId)}
              />
            </label>
          </div>
          {invalid ? (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {t("idsNumeric")}
            </p>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">{t("idsHint")}</p>
          )}
          <hr className="my-6 border-border" />
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <a
              href={GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border-[1.5px] border-primary bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("learnHowConnect")}
            </a>
            <Link
              href="/settings?tab=whatsapp"
              onClick={(e) => (invalid ? e.preventDefault() : saveIds())}
              aria-disabled={invalid}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {t("connectNow")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

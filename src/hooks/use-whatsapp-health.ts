"use client";

import { useEffect, useState } from "react";

import type { PhoneHealth } from "@/lib/whatsapp/phone-health";

/**
 * Meta number health for the signed-in account (same cached endpoint the
 * dashboard chip uses: private, 5 min). `undefined` while loading, `null`
 * if the request failed.
 */
export function useWhatsAppHealth(): PhoneHealth | null | undefined {
  const [health, setHealth] = useState<PhoneHealth | null | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/whatsapp/health")
      .then((res) => (res.ok ? (res.json() as Promise<PhoneHealth>) : null))
      .then((body) => {
        if (!cancelled) setHealth(body);
      })
      .catch(() => {
        if (!cancelled) setHealth(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return health;
}

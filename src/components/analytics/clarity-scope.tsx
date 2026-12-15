"use client";

import { useEffect } from "react";

type ClarityFn = (command: string, ...args: unknown[]) => void;

/**
 * Keeps Clarity recording limited to the public pages.
 *
 * The public pages link to /login and /signup with client-side
 * navigation, which keeps the same window (and Clarity) alive. This
 * stops Clarity when the public page unmounts, and starts it again if
 * the visitor comes back to a public page in the same tab.
 */
export function ClarityScope() {
  useEffect(() => {
    const w = window as unknown as { clarity?: ClarityFn; __clarityStopped?: boolean };
    if (w.__clarityStopped && w.clarity) {
      w.clarity("start");
      w.__clarityStopped = false;
    }
    return () => {
      if (w.clarity) {
        w.clarity("stop");
        w.__clarityStopped = true;
      }
    };
  }, []);
  return null;
}

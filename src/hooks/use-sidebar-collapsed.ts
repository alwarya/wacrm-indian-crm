"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "folloup.sidebar.collapsed";
const EVENT = "folloup:sidebar-collapsed";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

// Collapsed is the default: the dashboard opens wide, and people expand
// the menu when they want it. Only an explicit "0" keeps it open.
let memoryFallback = true;

const read = () => {
  try {
    return window.localStorage.getItem(KEY) !== "0";
  } catch {
    return memoryFallback;
  }
};

/** Desktop sidebar collapse state, shared by the sidebar and the header hamburger. */
export function useSidebarCollapsed(): [boolean, () => void] {
  const collapsed = useSyncExternalStore(subscribe, read, () => true);
  const toggle = useCallback(() => {
    try {
      window.localStorage.setItem(KEY, read() ? "0" : "1");
    } catch {
      /* private mode: keep the choice for this page only */
      memoryFallback = !memoryFallback;
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [collapsed, toggle];
}

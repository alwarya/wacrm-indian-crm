"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_MODE,
  DEFAULT_MODE_PREF,
  DEFAULT_THEME,
  MODE_STORAGE_KEY,
  STORAGE_KEY,
  isMode,
  isModePref,
  isThemeId,
  type Mode,
  type ModePref,
  type ThemeId,
} from "@/lib/themes";

/**
 * ThemeProvider — wraps the whole app, owns the two theming axes:
 *   • `theme` — the accent color (`data-theme` on <html>)
 *   • `mode`  — light / dark (`data-mode` on <html>), resolved from
 *     `modePref` (system / light / dark; system follows the device)
 * The two are independent, so any accent renders in either mode.
 *
 * The boot script in `src/app/layout.tsx` has already applied both
 * `data-theme` and `data-mode` before React hydrates, so by the time
 * this Provider mounts the page is already painted correctly. We just
 * read what's there and keep it in sync going forward.
 *
 * Persistence is localStorage only (device-scoped). A future
 * follow-up could mirror to `profiles.preferences` for cross-device
 * sync, but a per-device choice is also defensible — your phone may
 * deserve a different theme than your laptop.
 */

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId) => void;
  /** Resolved mode actually painted on <html> (light or dark). */
  mode: Mode;
  /** What the user picked: system, light or dark. */
  modePref: ModePref;
  setModePref: (next: ModePref) => void;
  setMode: (next: Mode) => void;
  toggleMode: () => void;
}

const DARK_QUERY = "(prefers-color-scheme: dark)";

function systemMode(): Mode {
  if (typeof window === "undefined" || !window.matchMedia) return DEFAULT_MODE;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function resolveMode(pref: ModePref): Mode {
  return pref === "system" ? systemMode() : pref;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): ThemeId {
  // One brand palette for every account (see the boot script in
  // src/app/layout.tsx): the accent is fixed; only light/dark is a choice.
  return DEFAULT_THEME;
}

function readInitialPref(): ModePref {
  if (typeof window === "undefined") return DEFAULT_MODE_PREF;
  try {
    const stored = localStorage.getItem(MODE_STORAGE_KEY);
    if (isModePref(stored)) return stored;
  } catch {
    // localStorage can throw in private-browsing / sandboxed contexts.
  }
  return DEFAULT_MODE_PREF;
}

function readInitialMode(): Mode {
  if (typeof window === "undefined") return DEFAULT_MODE;
  const fromAttr = document.documentElement.dataset.mode;
  if (isMode(fromAttr)) return fromAttr;
  return resolveMode(readInitialPref());
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(readInitialTheme);
  const [mode, setModeState] = useState<Mode>(readInitialMode);
  const [modePref, setModePrefState] = useState<ModePref>(readInitialPref);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = next;
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Same private-browsing edge case as above; the in-memory state
      // still updates so the current tab works for the session.
    }
  }, []);

  const applyMode = useCallback((next: Mode) => {
    setModeState(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.mode = next;
    }
  }, []);

  const setModePref = useCallback(
    (next: ModePref) => {
      setModePrefState(next);
      applyMode(resolveMode(next));
      try {
        localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Same private-browsing edge case as above.
      }
    },
    [applyMode],
  );

  const setMode = useCallback(
    (next: Mode) => setModePref(next),
    [setModePref],
  );

  const toggleMode = useCallback(() => {
    setModePref(mode === "dark" ? "light" : "dark");
  }, [mode, setModePref]);

  // While on "system", follow the device when it flips light/dark
  // (e.g. iOS automatic appearance at sunset).
  useEffect(() => {
    if (modePref !== "system" || !window.matchMedia) return;
    const mq = window.matchMedia(DARK_QUERY);
    const onChange = () => applyMode(mq.matches ? "dark" : "light");
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [modePref, applyMode]);

  // Sync from other tabs — change theme or mode in tab A, tab B
  // catches up without a refresh.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) {
        if (isThemeId(e.newValue) && e.newValue !== theme) {
          setThemeState(e.newValue);
          document.documentElement.dataset.theme = e.newValue;
        }
        return;
      }
      if (e.key === MODE_STORAGE_KEY) {
        const next = isModePref(e.newValue) ? e.newValue : DEFAULT_MODE_PREF;
        if (next !== modePref) {
          setModePrefState(next);
          applyMode(resolveMode(next));
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [theme, modePref, applyMode]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, mode, modePref, setModePref, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    // Fallback for components rendered outside the provider — return
    // no-op setters so callers don't crash. The boot script still
    // applied the right CSS attributes, so visually the page is fine.
    return {
      theme: DEFAULT_THEME,
      setTheme: () => {},
      mode: DEFAULT_MODE,
      modePref: DEFAULT_MODE_PREF,
      setModePref: () => {},
      setMode: () => {},
      toggleMode: () => {},
    };
  }
  return ctx;
}

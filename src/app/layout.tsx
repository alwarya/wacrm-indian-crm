import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/hooks/use-theme";
import { ThemedToaster } from "@/components/themed-toaster";
import {
  DEFAULT_MODE,
  DEFAULT_THEME,
  MODE_STORAGE_KEY,
  MODES,
} from "@/lib/themes";
import { LEGACY_STORAGE_MIGRATION_SCRIPT } from "@/lib/legacy-names";
import { SITE_URL } from "@/lib/seo/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Hindi / Marathi (Devanagari) glyphs; applied via html[lang] in globals.css.
// Not preloaded: most visitors read English, so the Devanagari files
// would compete with the page's critical requests. They still load on
// demand (display: swap) as soon as Hindi / Marathi text is on screen.
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  display: "swap",
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  const description = t("description");
  return {
    ...metadata,
    description,
    openGraph: {
      type: "website",
      siteName: "FolloUp",
      locale: "en_IN",
      title: "FolloUp",
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: "FolloUp",
      description,
    },
  };
}


// metadataBase is the absolute base for canonical, Open Graph and icon
// URLs (SITE_URL follows NEXT_PUBLIC_SITE_URL; production is folloup.in).
// Public pages are indexable by default; the app, auth and invite route
// groups set noindex in their own layouts.
const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FolloUp",
    template: "%s — FolloUp",
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark light",
  // Shrink the layout (not just the visual viewport) when the on-screen
  // keyboard opens, so the chat composer stays above it.
  interactiveWidget: "resizes-content",
};

// Inline boot script — runs before React hydrates so the user's
// chosen accent (data-theme) AND mode (data-mode) are on the <html>
// element before first paint. Without this every page load flashes
// the server-rendered defaults for a frame before the React tree
// mounts and applies the picked values.
//
// Kept dependency-free (no imports, no JSX) — must be a string the
// browser can run as a single <script>. Knowledge of valid ids is
// sourced from the THEME_IDS / MODES constants so adding one doesn't
// silently break the boot path.
const THEME_BOOT_SCRIPT = `
${LEGACY_STORAGE_MIGRATION_SCRIPT}
(function(){
  var d = document.documentElement;
  try {
    // One brand palette for every account: the accent is fixed, only
    // light/dark mode is a per-device choice.
    d.dataset.theme = ${JSON.stringify(DEFAULT_THEME)};

    var MODE_KEY = ${JSON.stringify(MODE_STORAGE_KEY)};
    var MODE_DEFAULT = ${JSON.stringify(DEFAULT_MODE)};
    var MODES = ${JSON.stringify(MODES)};
    var savedMode = localStorage.getItem(MODE_KEY);
    if (MODES.indexOf(savedMode) !== -1) {
      d.dataset.mode = savedMode;
    } else if (savedMode !== "system") {
      // Nothing saved yet: the default preference.
      d.dataset.mode = MODE_DEFAULT;
    } else {
      // "system": follow the device setting.
      var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      d.dataset.mode = dark ? "dark" : MODE_DEFAULT;
    }
  } catch (_e) {
    d.dataset.theme = ${JSON.stringify(DEFAULT_THEME)};
    d.dataset.mode = ${JSON.stringify(DEFAULT_MODE)};
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-theme={DEFAULT_THEME}
      data-mode={DEFAULT_MODE}
      className={`${inter.variable} ${devanagari.variable} h-full antialiased`}
      // The `theme-boot` script below rewrites `data-theme` and
      // `data-mode` on <html> from localStorage before React hydrates,
      // so for any non-default choice the client DOM intentionally
      // differs from the server-rendered defaults. suppressHydration-
      // Warning silences the expected mismatch — it only applies to
      // this element's own attributes, so genuine mismatches in
      // children still surface.
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground font-sans">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <ThemeProvider>
            {children}
            <ThemedToaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

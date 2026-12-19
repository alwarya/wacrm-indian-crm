import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * Baseline security headers applied to every response.
 *
 * CSP is enforced (`Content-Security-Policy`). It still allows
 * 'unsafe-inline' and 'unsafe-eval' for Next's inline scripts; moving to
 * nonces is a later step. A blocked resource shows as a CSP error in the
 * browser console: add its origin to the matching directive below.
 *
 * The rest of the headers are straight blocks, safe to enforce today:
 *   - HSTS: only meaningful on HTTPS (no-op on http://localhost).
 *   - X-Content-Type-Options / X-Frame-Options / Referrer-Policy:
 *     baseline OWASP hardening, no behavioural cost.
 *   - Permissions-Policy: we don't use camera / microphone / etc, so
 *     deny them. A supply-chain compromise or a forgotten plugin
 *     can't silently opt back in.
 */
const SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    // Microphone is allowed for same-origin (`self`) so the inbox
    // composer can record voice notes via MediaRecorder. Everything
    // else stays denied — a compromised dependency can't silently grab
    // the camera / geolocation / etc. Payment is allowed for Razorpay
    // Checkout's frames only (UPI / saved-card flows on the Billing page).
    key: "Permissions-Policy",
    value:
      'camera=(), microphone=(self), geolocation=(), payment=(self "https://api.razorpay.com" "https://checkout.razorpay.com"), usb=()',
  },
  {
    // Enforced since the Dec 2026 security audit (it was report-only).
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js needs 'unsafe-inline' for its inline hydration script
      // and 'unsafe-eval' in dev + some production optimisations.
      // Nonce-based CSP is a later project.
      // checkout.razorpay.com: Razorpay Checkout on the Billing page.
      // vercel.live: the Vercel toolbar on preview deployments.
      // googletagmanager.com: Google Tag Manager (GTM-NLDRHZDJ) on the
      // public pages, plus the GA4 / Google Ads tags it loads.
      // *.clarity.ms: Microsoft Clarity (www.clarity.ms tag loader,
      // scripts.clarity.ms) on the public pages only.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com https://vercel.live https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://*.clarity.ms",
      "frame-src https://api.razorpay.com https://checkout.razorpay.com https://vercel.live https://www.googletagmanager.com https://td.doubleclick.net",
      // Tailwind + inline style attributes on lots of components.
      "style-src 'self' 'unsafe-inline'",
      // Supabase public-bucket avatars, contact avatars (arbitrary
      // https URLs paste-able from the UI), OG images, data URLs for
      // tiny inline assets.
      "img-src 'self' data: blob: https:",
      // Outbound media previews (blob: from MediaRecorder + file picker)
      // and chat-media audio/video, which /api/media redirects to a
      // signed *.supabase.co URL.
      "media-src 'self' blob: https://*.supabase.co",
      "font-src 'self' data:",
      // Supabase REST + realtime (WSS). All Meta API calls happen
      // server-side, so graph.facebook.com does not belong here.
      // Google hosts: GA4 hits (analytics.google.com, *.g.doubleclick.net
      // for Signals) and Google Ads, sent by tags inside GTM.
      // Microsoft Clarity uploads to *.clarity.ms and c.bing.com.
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.razorpay.com https://lumberjack.razorpay.com https://vercel.live wss://ws-us3.pusher.com https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://www.google.co.in https://www.googleadservices.com https://*.clarity.ms https://c.bing.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
] as const;

const APP_LOCALE = ["en", "pt", "es", "ko", "hi", "mr"].includes(process.env.NEXT_PUBLIC_APP_LOCALE ?? "")
  ? (process.env.NEXT_PUBLIC_APP_LOCALE as string)
  : "en";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      "@app-messages": `./messages/${APP_LOCALE}.json`,
    },
  },
  // Emit a self-contained server bundle (.next/standalone) so the
  // Docker image can run without node_modules or the Next CLI.
  // Harmless outside Docker: `next start` keeps working as before.
  output: "standalone",
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
    cpus: 4,
  },
  // The invoice PDF renderer reads its font files from disk at runtime
  // (src/lib/invoices/pdf.ts), which file tracing can't see on its own.
  // The WhatsApp webhook renders too: the AI auto-reply sends proformas.
  outputFileTracingIncludes: {
    "/api/invoices": ["./src/lib/invoices/fonts/*.ttf"],
    "/api/invoices/**": ["./src/lib/invoices/fonts/*.ttf"],
    "/api/whatsapp/webhook": ["./src/lib/invoices/fonts/*.ttf"],
    "/api/billing/payments/**": ["./src/lib/invoices/fonts/*.ttf"],
  },
  // Stop `next dev` from overwriting the repo's hand-written AGENTS.md.
  agentRules: false,

  /**
   * Cross-origin dev access (Next.js 16).
   *
   * Next 16 blocks requests to dev-only resources (`/_next/*` internals,
   * the HMR websocket, the dev overlay) unless the browser's Origin is
   * the host the dev server booted on — `localhost` by default. Tunnels
   * like ngrok serve the app from a public HTTPS host, so without
   * allow-listing that host those dev requests come back 403: HMR stops
   * working and the dev session degrades over the tunnel (issue #365).
   *
   * Wildcards match subdomains only (Next's CSRF matcher), so the
   * randomised tunnel subdomain is covered. Add any other host via
   * `ALLOWED_DEV_ORIGINS` (comma-separated). This key is dev-only and
   * has no effect on a production build.
   */
  allowedDevOrigins: [
    "*.ngrok-free.app",
    "*.ngrok.app",
    "*.ngrok.io",
    "*.trycloudflare.com",
    "*.loca.lt",
    ...(process.env.ALLOWED_DEV_ORIGINS
      ? process.env.ALLOWED_DEV_ORIGINS.split(",")
          .map((origin) => origin.trim())
          .filter(Boolean)
      : []),
  ],

  /**
   * Cache-Control policy.
   *
   * Why this exists:
   *   Hostinger's CDN was applying `s-maxage=31536000` (1 year) to
   *   prerendered HTML pages by default. When a new deploy shipped
   *   fresh Turbopack chunk hashes, the edge kept serving year-old
   *   HTML referencing chunk filenames that no longer existed on
   *   disk — result: HTML 200, every /_next/static/*.js and .css
   *   came back 404, the page rendered unstyled. Private/incognito
   *   did nothing because the cache is server-side.
   *
   * Strategy:
   *   - /_next/static/* — leave to Next. Turbopack dev chunks can go
   *     stale if we force immutable caching here; Next already emits
   *     the correct production headers for hashed assets.
   *   - /api/*          — no-store. API responses are per-user and
   *     must never be shared across requests at the edge.
   *
   * Security headers are appended via a separate catch-all rule
   * below — Next.js merges headers from every matching rule, so
   * they apply to every response regardless of which cache rule
   * matched.
   */
  // Kakaji was renamed Kaka (19 Dec 2026): old /kakaji links in shared
  // posts and WhatsApp messages keep working.
  async redirects() {
    return [{ source: "/kakaji", destination: "/kaka", permanent: true }];
  },

  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/:path((?!_next/static|_next/image|api).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-store",
          },
        ],
      },
      {
        // Public marketing pages hold no per-user data, so they use
        // no-cache instead of no-store: still revalidated on every load
        // and never kept by a shared CDN, but the browser may keep them
        // in its back/forward cache (instant Back, a Lighthouse audit).
        // The logged-in app keeps no-store so Back after logout can't
        // show it.
        source: "/:page(|features|pricing|contact|terms|privacy|refund-policy)",
        headers: [{ key: "Cache-Control", value: "private, no-cache" }],
      },
      {
        // Keep the logged-in app and the API out of search results even
        // when a crawler only sees the login redirect (the pages' own
        // noindex meta never reaches it). Marketing pages stay indexable.
        source:
          "/:area(api|auth|join|dashboard|inbox|contacts|pipelines|broadcasts|automations|flows|agents|notifications|settings|integrations|invite|billing|role|projects|templates)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source:
          "/:area(api|auth|join|dashboard|inbox|contacts|pipelines|broadcasts|automations|flows|agents|notifications|settings|integrations|invite|billing|role|projects|templates)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Security headers on every response, including /_next/static
        // assets (nosniff matters there) and /api/* (HSTS + referrer-
        // policy don't hurt).
        source: "/:path*",
        headers: [...SECURITY_HEADERS],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

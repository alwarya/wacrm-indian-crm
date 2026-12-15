import Script from "next/script";

/**
 * Google Tag Manager containers for the marketing site (folloup.in).
 *
 * Loaded on public pages only: the home page, the (legal) group
 * (features, pricing, contact, policies) and /login + /signup. The app
 * itself (inbox, contacts, broadcasts...) shows customers' private
 * chats and phone numbers, so no third-party tags run there. Reset and
 * invite pages are left out too: their URLs carry one-time tokens.
 *
 * - GTM-NLDRHZDJ fires GA4 G-CSG75NFJF3.
 * - GTM-KJPJGBS6 was added on 2026-12-15 (a second Google tag).
 *   If both containers ever fire the same GA4 ID, pageviews double.
 *
 * Each container is a plain <script async src=".../gtm.js?id=..."> so
 * it sits in the server-rendered <head> (React hoists async scripts and
 * loads each src once). Google's "Test your website" checker reads the
 * raw HTML and looks for exactly this tag; next/script's
 * afterInteractive scripts are not in the raw HTML as script tags.
 *
 * The dataLayer start event is pushed once for both containers (two
 * pushes would make each container count every pageview twice).
 *
 * Render <GoogleTagManager /> once per page. The CSP in next.config.ts
 * allows the Google hosts this needs.
 */
export const GTM_IDS = ["GTM-NLDRHZDJ", "GTM-KJPJGBS6"] as const;

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
      </Script>
      {GTM_IDS.map((id) => (
        <script key={id} async src={`https://www.googletagmanager.com/gtm.js?id=${id}`} />
      ))}
      <noscript>
        {GTM_IDS.map((id) => (
          <iframe
            key={id}
            src={`https://www.googletagmanager.com/ns.html?id=${id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        ))}
      </noscript>
    </>
  );
}

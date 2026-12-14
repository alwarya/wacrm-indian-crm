import Script from "next/script";

/**
 * Google Tag Manager container for the marketing site (folloup.in).
 *
 * Loaded on public pages only: the home page, the (legal) group
 * (features, pricing, contact, policies) and /login + /signup. The app
 * itself (inbox, contacts, broadcasts...) shows customers' private
 * chats and phone numbers, so no third-party tags run there. Reset and
 * invite pages are left out too: their URLs carry one-time tokens.
 *
 * Render <GoogleTagManager /> once per page. The CSP in next.config.ts
 * allows the Google hosts this needs.
 */
export const GTM_ID = "GTM-NLDRHZDJ";

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}

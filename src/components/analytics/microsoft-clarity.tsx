import Script from 'next/script';

import { ClarityScope } from './clarity-scope';

/**
 * Microsoft Clarity (heatmaps + session recordings) for folloup.in.
 *
 * Clarity records what is on screen, so it runs ONLY on the public
 * marketing pages: the home page and the (legal) group (features,
 * pricing, contact, terms, privacy, refund policy, data deletion).
 * Never render it in the app (inbox, Live Chat, contacts, settings):
 * those screens show customers' private chats and phone numbers.
 * It is also kept off /login and /signup, where people type their
 * details; <ClarityScope /> stops it when a visitor moves there by
 * client-side navigation.
 *
 * Render <MicrosoftClarity /> once per page. The CSP in next.config.ts
 * allows *.clarity.ms (script + connect) and c.bing.com (connect).
 */
export const CLARITY_PROJECT_ID = 'ztaus5khbf';

export function MicrosoftClarity() {
  return (
    <>
      <ClarityScope />
      <Script id="ms-clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`}
      </Script>
    </>
  );
}

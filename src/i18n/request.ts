import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';
import { isAppLocale, LOCALE_COOKIE, type AppLocale } from './locales';

type Messages = Record<string, unknown>;

/** Overlay `over` on `base` key by key, so a partial catalogue (hi/mr)
 *  falls back to English for anything not yet translated. */
function mergeMessages(base: Messages, over: Messages): Messages {
  const out: Messages = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    out[k] =
      v && typeof v === 'object' && !Array.isArray(v) && b && typeof b === 'object'
        ? mergeMessages(b as Messages, v as Messages)
        : v;
  }
  return out;
}

export default getRequestConfig(async () => {
  // Per-browser choice (language switcher) wins; the build-time
  // NEXT_PUBLIC_APP_LOCALE is the deployment default; English otherwise.
  // An invalid value must not be returned: next-intl uses the locale for
  // formatting as well as dictionary lookup.
  let locale: AppLocale = 'en';
  const envDefault = process.env.NEXT_PUBLIC_APP_LOCALE;
  if (isAppLocale(envDefault)) locale = envDefault;
  try {
    const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
    if (isAppLocale(fromCookie)) locale = fromCookie;
  } catch {
    // No request scope (e.g. static generation) — keep the default.
  }

  const english = (await import(`../../messages/en.json`)).default as Messages;
  let messages = english;
  if (locale !== 'en') {
    try {
      const localized = (await import(`../../messages/${locale}.json`)).default as Messages;
      messages = mergeMessages(english, localized);
    } catch {
      // Dictionary unavailable — English.
    }
  }

  return {
    locale,
    messages,
  };
});

import { createTranslator } from 'next-intl';

import { LOCALE_COOKIE, isAppLocale, type AppLocale } from '@/i18n/locales';
import { getT, type Translate, type TranslateValues } from './translate';
import en from '../../../messages/en.json';
import es from '../../../messages/es.json';
import hi from '../../../messages/hi.json';
import ko from '../../../messages/ko.json';
import mr from '../../../messages/mr.json';
import pt from '../../../messages/pt.json';

/**
 * SERVER-ONLY (API routes). Like `getT`, but the language follows the
 * caller's `folloup_locale` cookie (the header language switcher) instead of
 * the build-time default, so a Hindi user sees API errors in Hindi.
 *
 * Do not import this from client components — it bundles every catalogue.
 *
 * The cookie is read synchronously from Next's request store so existing
 * module-level `const t = getT('Api')` call sites keep working: the locale is
 * resolved at each `t(...)` call, not when `getT` runs. Anything that goes
 * wrong (no request scope, unknown locale, store shape changed in a future
 * Next version) falls back to the build-time translator from `getT`.
 */

type Catalogue = Record<string, unknown>;

function merge(base: Catalogue, over: Catalogue): Catalogue {
  const out: Catalogue = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    out[k] =
      v && typeof v === 'object' && !Array.isArray(v) && b && typeof b === 'object'
        ? merge(b as Catalogue, v as Catalogue)
        : v;
  }
  return out;
}

const RAW: Record<AppLocale, Catalogue> = {
  en: en as Catalogue,
  es: es as Catalogue,
  pt: pt as Catalogue,
  ko: ko as Catalogue,
  hi: hi as Catalogue,
  mr: mr as Catalogue,
};

const merged = new Map<AppLocale, Catalogue>();
function catalogue(locale: AppLocale): Catalogue {
  let m = merged.get(locale);
  if (!m) {
    m = locale === 'en' ? RAW.en : merge(RAW.en, RAW[locale]);
    merged.set(locale, m);
  }
  return m;
}

function requestLocale(): AppLocale | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('next/dist/server/app-render/work-unit-async-storage.external') as {
      workUnitAsyncStorage?: { getStore(): unknown };
    };
    const store = mod.workUnitAsyncStorage?.getStore() as
      | { type?: string; cookies?: { get(name: string): { value?: string } | undefined } }
      | undefined;
    if (store?.type !== 'request') return null;
    const value = store.cookies?.get(LOCALE_COOKIE)?.value;
    return isAppLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function getRequestT(namespace: string): Translate {
  const fallback = getT(namespace);
  return (key: string, values?: TranslateValues) => {
    const locale = requestLocale();
    if (!locale) return fallback(key, values);
    try {
      const t = createTranslator({
        locale,
        messages: catalogue(locale),
        namespace: namespace as never,
      }) as unknown as (k: string, v?: TranslateValues) => string;
      return t(key, values);
    } catch {
      return fallback(key, values);
    }
  };
}

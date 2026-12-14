/**
 * Locales the UI can render. The active one is chosen per browser via the
 * `folloup_locale` cookie (language switcher in the header); the
 * `NEXT_PUBLIC_APP_LOCALE` build-time env remains the deployment default.
 */
export const SUPPORTED_LOCALES = ['en', 'hi', 'mr', 'pt', 'es', 'ko'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

export const LOCALE_COOKIE = 'folloup_locale'

/** Native names shown in the language switcher. */
export const LOCALE_LABELS: Record<AppLocale, string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
  pt: 'Português',
  es: 'Español',
  ko: '한국어',
}

/** The three languages offered to Indian SMB users in the switcher. */
export const SWITCHER_LOCALES: AppLocale[] = ['en', 'hi', 'mr']

export function isAppLocale(value: string | undefined | null): value is AppLocale {
  return !!value && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/** Browser-only: remember the chosen language for a year. */
export function writeLocaleCookie(locale: AppLocale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`
}

import { enUS, es, hi, ko, ptBR } from 'date-fns/locale';
import type { Locale } from 'date-fns';

const dateLocales: Record<string, Locale> = { en: enUS, pt: ptBR, es, ko, hi, mr: hi };

// date-fns ships no Marathi locale; Hindi shares the Devanagari script and digits.
/** Match date-fns labels to the app catalogue, including Brazilian Portuguese. */
export function getDateLocale(locale: string): Locale {
  return dateLocales[locale] ?? enUS;
}

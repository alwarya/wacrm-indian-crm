import { describe, expect, it } from 'vitest';

import { extractVariableIndices } from '@/lib/whatsapp/template-validators';
import {
  LIBRARY_INDUSTRIES,
  LIBRARY_LANGUAGES,
  TEMPLATE_LIBRARY,
  industryForBusinessType,
  libraryFor,
  libraryLanguageForLocale,
  templateIn,
} from './library';

const LANGS = LIBRARY_LANGUAGES.map((l) => l.id);

describe('template library', () => {
  it('has unique ids and valid Meta names', () => {
    const ids = new Set(TEMPLATE_LIBRARY.map((t) => t.id));
    expect(ids.size).toBe(TEMPLATE_LIBRARY.length);
    for (const t of TEMPLATE_LIBRARY) {
      expect(t.name).toMatch(/^[a-z0-9_]+$/);
    }
  });

  it('has every template in every language', () => {
    for (const t of TEMPLATE_LIBRARY) {
      expect(Object.keys(t.content).sort(), t.id).toEqual([...LANGS].sort());
    }
  });

  it('has one sample per variable, numbered 1..n, in every language', () => {
    for (const t of TEMPLATE_LIBRARY) {
      for (const lang of LANGS) {
        const c = t.content[lang];
        const idx = extractVariableIndices(c.body);
        expect(idx, `${t.id}/${lang}`).toEqual(idx.map((_, i) => i + 1));
        expect(c.samples.length, `${t.id}/${lang}`).toBe(idx.length);
      }
    }
  });

  it('uses the same variables and number of buttons in every language', () => {
    for (const t of TEMPLATE_LIBRARY) {
      const base = extractVariableIndices(t.content.en.body);
      for (const lang of LANGS) {
        expect(extractVariableIndices(t.content[lang].body), `${t.id}/${lang}`).toEqual(base);
        expect(t.content[lang].buttons?.length ?? 0, `${t.id}/${lang}`).toBe(t.content.en.buttons?.length ?? 0);
      }
    }
  });

  it('keeps quick-reply buttons within Meta’s 25 characters', () => {
    for (const t of TEMPLATE_LIBRARY) {
      for (const lang of LANGS) {
        for (const b of t.content[lang].buttons ?? []) {
          expect(b.text.length, `${t.id}/${lang}: ${b.text}`).toBeLessThanOrEqual(25);
        }
      }
    }
  });

  it('writes Hindi and Marathi in Devanagari, not Roman script', () => {
    for (const t of TEMPLATE_LIBRARY) {
      for (const lang of ['hi', 'mr'] as const) {
        expect(t.content[lang].body, `${t.id}/${lang}`).toMatch(/[ऀ-ॿ]/);
      }
    }
  });

  it('submits each language under its Meta code', () => {
    const tpl = TEMPLATE_LIBRARY[0];
    expect(templateIn(tpl, 'en').metaLanguage).toBe('en');
    expect(templateIn(tpl, 'hi').metaLanguage).toBe('hi');
    expect(templateIn(tpl, 'mr').metaLanguage).toBe('mr');
    expect(templateIn(tpl, 'hinglish').metaLanguage).toBe('en');
  });

  it('picks the gallery language from the UI locale', () => {
    expect(libraryLanguageForLocale('hi')).toBe('hi');
    expect(libraryLanguageForLocale('mr')).toBe('mr');
    expect(libraryLanguageForLocale('en')).toBe('en');
    expect(libraryLanguageForLocale('es')).toBe('en');
  });

  it('every industry tab has templates', () => {
    for (const i of LIBRARY_INDUSTRIES) {
      expect(libraryFor(i.id).length).toBeGreaterThan(0);
    }
  });

  it('maps business types', () => {
    expect(industryForBusinessType('real_estate')).toBe('realestate');
    expect(industryForBusinessType('unknown')).toBe('general');
  });
});

import { describe, expect, it } from 'vitest';

import { LIBRARY_INDUSTRIES } from './library';
import {
  WELCOME_LANGS,
  WELCOME_MAX,
  previewWelcome,
  welcomeDefault,
} from './welcome-defaults';

describe('welcome defaults', () => {
  it('has every industry in every language, within the length cap', () => {
    for (const i of LIBRARY_INDUSTRIES) {
      for (const l of WELCOME_LANGS) {
        const text = welcomeDefault(i.id, l.id, 'Sharma Classes');
        expect(text.length, `${i.id}/${l.id}`).toBeGreaterThan(20);
        expect(text.length).toBeLessThanOrEqual(WELCOME_MAX);
        expect(text).toContain('Sharma Classes');
        expect(text).not.toContain('{{shop}}');
        expect(text).toContain('{{name}}');
      }
    }
  });

  it('falls back when the shop name is empty and fills the preview name', () => {
    expect(welcomeDefault('general', 'en', '  ')).toContain('our shop');
    expect(previewWelcome('Hi {{name}} and {{ name }}', 'Riya')).toBe('Hi Riya and Riya');
  });
});

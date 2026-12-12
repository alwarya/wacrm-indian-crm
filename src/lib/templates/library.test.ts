import { describe, expect, it } from 'vitest';

import { extractVariableIndices } from '@/lib/whatsapp/template-validators';
import {
  LIBRARY_INDUSTRIES,
  TEMPLATE_LIBRARY,
  industryForBusinessType,
  libraryFor,
} from './library';

describe('template library', () => {
  it('has unique ids and valid Meta names', () => {
    const ids = new Set(TEMPLATE_LIBRARY.map((t) => t.id));
    expect(ids.size).toBe(TEMPLATE_LIBRARY.length);
    for (const t of TEMPLATE_LIBRARY) {
      expect(t.name).toMatch(/^[a-z0-9_]+$/);
    }
  });

  it('has one sample per variable, numbered 1..n', () => {
    for (const t of TEMPLATE_LIBRARY) {
      const idx = extractVariableIndices(t.body);
      expect(idx).toEqual(idx.map((_, i) => i + 1));
      expect(t.samples.length, t.id).toBe(idx.length);
    }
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

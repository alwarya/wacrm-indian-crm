import { describe, expect, it } from 'vitest';
import { getServiceWindow, requiresOpenWindow, SERVICE_WINDOW_MS } from './service-window';

const NOW = Date.parse('2026-12-12T10:00:00.000Z');
const ago = (ms: number) => new Date(NOW - ms).toISOString();

describe('getServiceWindow', () => {
  it('is open within 24h and reports time left', () => {
    const w = getServiceWindow(ago(2 * 60 * 60 * 1000), NOW);
    expect(w.open).toBe(true);
    expect(w.msLeft).toBe(SERVICE_WINDOW_MS - 2 * 60 * 60 * 1000);
  });

  it('is closed exactly at 24h and beyond', () => {
    expect(getServiceWindow(ago(SERVICE_WINDOW_MS), NOW).open).toBe(false);
    const w = getServiceWindow(ago(SERVICE_WINDOW_MS + 1), NOW);
    expect(w.open).toBe(false);
    expect(w.msLeft).toBe(0);
  });

  it('is closed when the customer never wrote or the date is invalid', () => {
    expect(getServiceWindow(null, NOW)).toEqual({ open: false, closesAt: null, msLeft: 0 });
    expect(getServiceWindow(undefined, NOW).open).toBe(false);
    expect(getServiceWindow('not-a-date', NOW).open).toBe(false);
  });
});

describe('requiresOpenWindow', () => {
  it('exempts templates only', () => {
    expect(requiresOpenWindow('template')).toBe(false);
    for (const t of ['text', 'interactive', 'image', 'video', 'document', 'audio']) {
      expect(requiresOpenWindow(t)).toBe(true);
    }
  });
});

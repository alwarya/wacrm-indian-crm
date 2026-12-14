import { describe, expect, it } from 'vitest';
import { avatarColor } from './avatar-color';

describe('avatarColor', () => {
  it('is stable for the same seed', () => {
    expect(avatarColor('contact-1')).toBe(avatarColor('contact-1'));
  });
  it('falls back to brand green without a seed', () => {
    expect(avatarColor(null)).toBe('#0b5d4f');
  });
  it('spreads different seeds over more than one colour', () => {
    const seen = new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(avatarColor));
    expect(seen.size).toBeGreaterThan(1);
  });
});

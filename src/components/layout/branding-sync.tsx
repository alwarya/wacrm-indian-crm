'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';

function isValidHex(color: string | null | undefined): color is string {
  return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color.trim());
}

function getContrastingForeground(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.62 ? '#0f172a' : '#ffffff';
}

/**
 * Applies the active business's whitelabel primary colour & business name
 * across the entire app shell by overriding CSS custom properties on <html>.
 */
export function BrandingSync() {
  const { account } = useAuth();
  const primaryColor = account?.primary_color;
  const businessName = account?.name;

  useEffect(() => {
    const root = document.documentElement;
    if (isValidHex(primaryColor)) {
      const hex = primaryColor.trim();
      const fg = getContrastingForeground(hex);
      root.style.setProperty('--primary', hex);
      root.style.setProperty('--primary-foreground', fg);
      root.style.setProperty('--primary-hover', `color-mix(in srgb, ${hex} 84%, black)`);
      root.style.setProperty('--primary-soft', `color-mix(in srgb, ${hex} 14%, transparent)`);
      root.style.setProperty('--primary-soft-2', `color-mix(in srgb, ${hex} 24%, transparent)`);
      root.style.setProperty('--ring', hex);
      root.style.setProperty('--sidebar-primary', hex);
      root.style.setProperty('--sidebar-primary-foreground', fg);
      root.style.setProperty('--chart-1', hex);
    } else {
      const props = [
        '--primary',
        '--primary-foreground',
        '--primary-hover',
        '--primary-soft',
        '--primary-soft-2',
        '--ring',
        '--sidebar-primary',
        '--sidebar-primary-foreground',
        '--chart-1',
      ];
      props.forEach((p) => root.style.removeProperty(p));
    }
  }, [primaryColor]);

  useEffect(() => {
    if (businessName && typeof document !== 'undefined') {
      document.title = `${businessName} — WhatsApp CRM`;
    }
  }, [businessName]);

  return null;
}

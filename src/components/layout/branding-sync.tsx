'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';

/**
 * Keeps the shell on the single brand palette and puts the business name in
 * the tab title.
 */
export function BrandingSync() {
  const { account } = useAuth();
  const businessName = account?.name;

  useEffect(() => {
    // One brand palette for every account. A per-business colour stored in
    // accounts.primary_color is no longer applied; clear any override an
    // older build may have left on <html>.
    const root = document.documentElement;
    [
      '--primary',
      '--primary-foreground',
      '--primary-hover',
      '--primary-soft',
      '--primary-soft-2',
      '--ring',
      '--sidebar-primary',
      '--sidebar-primary-foreground',
      '--chart-1',
    ].forEach((p) => root.style.removeProperty(p));
  }, []);

  useEffect(() => {
    if (businessName && typeof document !== 'undefined') {
      document.title = `${businessName} — WhatsApp CRM`;
    }
  }, [businessName]);

  return null;
}

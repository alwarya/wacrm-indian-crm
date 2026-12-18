'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  isSignupOutcome,
  tokenExpiryState,
  type SignupOutcome,
} from '@/lib/whatsapp/embedded-signup';

const START_URL = '/api/whatsapp/embedded-signup/start';
/** Meta's flow for a number that stays on the WhatsApp Business app. */
const START_BUSINESS_APP_URL = `${START_URL}?mode=business_app`;

/**
 * "Connect with Facebook" (Meta Embedded Signup). Shown only when the
 * server has the Meta app + configuration ids. After Meta's redirect the
 * callback lands back here with `?es=<outcome>`, shown once as a banner.
 * Once a number is saved the connect prompt hides; Settings shows
 * Disconnect instead.
 */
export function EmbeddedSignupCard({
  canEdit,
  onConnected,
  tokenExpiresAt,
  connected = false,
}: {
  canEdit: boolean;
  /** A number is already saved: no "Connect" prompt, only the reconnect warning. */
  connected?: boolean;
  onConnected?: () => void;
  /** whatsapp_config.access_token_expires_at, for the reconnect warning. */
  tokenExpiresAt?: string | null;
}) {
  const t = useTranslations('Settings.whatsapp.embedded');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [enabled, setEnabled] = useState(false);
  // Read Meta's result once on mount; the effect below then drops it
  // from the URL so a refresh doesn't show it again.
  const [outcome] = useState<SignupOutcome | null>(() => {
    const es = searchParams.get('es');
    return isSignupOutcome(es) ? es : null;
  });

  useEffect(() => {
    let alive = true;
    fetch('/api/whatsapp/embedded-signup')
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d) => alive && setEnabled(Boolean(d?.enabled)))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!isSignupOutcome(searchParams.get('es'))) return;
    if (
      outcome === 'connected' ||
      outcome === 'connected_business_app' ||
      outcome === 'connected_unregistered'
    ) {
      onConnected?.();
    }
    const params = new URLSearchParams(searchParams.toString());
    params.delete('es');
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [searchParams, router, onConnected, outcome]);

  const good = outcome === 'connected' || outcome === 'connected_business_app' || outcome === 'demo';
  const expiry = tokenExpiryState(tokenExpiresAt);
  const expiryDate = tokenExpiresAt
    ? new Date(tokenExpiresAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  return (
    <>
      {outcome && (
        <Alert
          role="status"
          className={`rounded-xl bg-card ${good ? 'border-primary/40' : 'border-status-warning/40'}`}
        >
          <div className="flex items-start gap-3">
            {good ? (
              <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" aria-hidden />
            ) : (
              <AlertTriangle className="size-5 text-status-warning mt-0.5 shrink-0" aria-hidden />
            )}
            <div className="flex-1 min-w-0">
              <AlertTitle className="text-foreground font-semibold mb-1">
                {t(`result.${outcome}.title`)}
              </AlertTitle>
              <AlertDescription className="text-muted-foreground text-sm">
                {t(`result.${outcome}.body`)}
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}

      {expiry && (
        <Alert
          role="alert"
          className={`rounded-xl bg-card ${expiry === 'expired' ? 'border-status-critical/40' : 'border-status-warning/40'}`}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className={`size-5 mt-0.5 shrink-0 ${expiry === 'expired' ? 'text-status-critical' : 'text-status-warning'}`}
              aria-hidden
            />
            <div className="flex-1 min-w-0">
              <AlertTitle className="text-foreground font-semibold mb-1">
                {t(`expiry.${expiry}.title`)}
              </AlertTitle>
              <AlertDescription className="text-muted-foreground text-sm">
                {t(`expiry.${expiry}.body`, { date: expiryDate })}
              </AlertDescription>
              {enabled && canEdit && (
                <a href={START_URL} className={`${buttonVariants({ size: 'sm' })} mt-3`}>
                  {t('expiry.reconnect')}
                </a>
              )}
            </div>
          </div>
        </Alert>
      )}

      {enabled && canEdit && !connected && (
        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle className="text-foreground">{t('title')}</CardTitle>
            <CardDescription className="text-muted-foreground">{t('description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <a href={START_URL} className={buttonVariants()}>
              {t('button')}
              <ExternalLink className="size-4" aria-hidden />
            </a>
            <p className="text-xs leading-5 text-muted-foreground">{t('hint')}</p>
            <div className="mt-4 border-t border-border pt-4 space-y-2">
              <p className="text-sm font-medium text-foreground">{t('businessApp.title')}</p>
              <p className="text-sm text-muted-foreground">{t('businessApp.description')}</p>
              <a href={START_BUSINESS_APP_URL} className={buttonVariants({ variant: 'outline' })}>
                {t('businessApp.button')}
                <ExternalLink className="size-4" aria-hidden />
              </a>
              <p className="text-xs leading-5 text-muted-foreground">{t('businessApp.hint')}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}

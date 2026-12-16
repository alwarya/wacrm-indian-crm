'use client';

import { useState } from 'react';
import { Store, ArrowRight, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  enableDemoModeBrowser,
  DEMO_OWNER_ID,
  type DemoBusinessType,
} from '@/lib/demo/mode';

const BUSINESS_TYPES: ReadonlyArray<DemoBusinessType> = [
  'boutique',
  'coaching',
  'bakery',
  'salon',
  'clinic',
  'jewellery',
  'gym',
  'restaurant',
  'mobile_shop',
  'real_estate',
  'agro',
  'printing',
];

interface DemoMyBusinessCardProps {
  compact?: boolean;
  onSuccess?: () => void;
  className?: string;
}

/**
 * "Demo My Business": pick a business name and type and get a sample
 * workspace for it. Shown before sign-in only (login page, and the Demo
 * Mode banner for visitors already exploring the demo), never to a
 * signed-in customer.
 */
export function DemoMyBusinessCard({
  compact = false,
  onSuccess,
  className = '',
}: DemoMyBusinessCardProps) {
  const t = useTranslations('DemoMyBusiness');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState<DemoBusinessType>('boutique');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = businessName.trim();
    if (!trimmedName) {
      toast.error(t('nameRequired'));
      return;
    }
    setSubmitting(true);
    try {
      enableDemoModeBrowser(DEMO_OWNER_ID);
      const res = await fetch('/api/demo/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Owner name and city only flavour the sample data; the defaults
        // are fine and asking for them slowed people down.
        body: JSON.stringify({
          businessName: trimmedName,
          businessType,
          ownerName: 'Owner',
          city: 'Nagpur',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || t('failed'));
      }
      toast.success(t('ready', { name: trimmedName }));
      if (onSuccess) {
        onSuccess();
      } else {
        window.location.href = '/dashboard';
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('failed'));
      setSubmitting(false);
    }
  }

  return (
    <Card className={`border-primary/30 bg-card ${className}`}>
      <CardHeader className={compact ? 'pb-3' : 'pb-4'}>
        <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Store className="h-4 w-4" />
          </span>
          {t('title')}
        </CardTitle>
        <CardDescription className="text-xs">{t('desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="demo-biz-name" className="text-xs">
              {t('name')}
            </Label>
            <Input
              id="demo-biz-name"
              placeholder={t('namePlaceholder')}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
              className="h-11 text-base sm:h-9 sm:text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="demo-biz-type" className="text-xs">
              {t('type')}
            </Label>
            <select
              id="demo-biz-type"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value as DemoBusinessType)}
              className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-1 text-base shadow-sm sm:h-9 sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt} value={bt}>
                  {t(`types.${bt}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 pt-1">
            <Button
              type="submit"
              disabled={submitting}
              className="h-11 w-full gap-2 bg-primary sm:h-9 text-primary-foreground hover:bg-primary/90"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t('creating')}
                </>
              ) : (
                <>
                  {t('create')}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

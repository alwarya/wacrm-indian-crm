'use client';

import { useState } from 'react';
import { Store, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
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

const BUSINESS_TYPES: Array<{ value: DemoBusinessType; label: string; emoji: string }> = [
  { value: 'boutique', label: 'Boutique & Ethnic Wear', emoji: '👗' },
  { value: 'coaching', label: 'Coaching Center', emoji: '🎓' },
  { value: 'bakery', label: 'Home Bakery & Cakes', emoji: '🎂' },
  { value: 'salon', label: 'Salon & Beauty Parlour', emoji: '💇‍♀️' },
  { value: 'clinic', label: 'Clinic & Diagnostics', emoji: '🏥' },
  { value: 'jewellery', label: 'Jewellery Showroom', emoji: '💍' },
  { value: 'gym', label: 'Fitness & Gym', emoji: '💪' },
  { value: 'restaurant', label: 'Restaurant & Catering', emoji: '🍛' },
  { value: 'mobile_shop', label: 'Mobile & Electronics Shop', emoji: '📱' },
  { value: 'real_estate', label: 'Real Estate & Property', emoji: '🏠' },
];

interface DemoMyBusinessCardProps {
  compact?: boolean;
  onSuccess?: () => void;
  className?: string;
}

export function DemoMyBusinessCard({
  compact = false,
  onSuccess,
  className = '',
}: DemoMyBusinessCardProps) {
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState<DemoBusinessType>('boutique');
  const [ownerName, setOwnerName] = useState('');
  const [city, setCity] = useState('Nagpur');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = businessName.trim();
    if (!trimmedName) {
      toast.error('Please enter your Business Name');
      return;
    }
    setSubmitting(true);
    try {
      enableDemoModeBrowser(DEMO_OWNER_ID);
      const res = await fetch('/api/demo/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: trimmedName,
          businessType,
          ownerName: ownerName.trim() || 'Owner',
          city: city.trim() || 'Nagpur',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Could not create custom demo');
      }
      toast.success(`${trimmedName} demo ready! Opening your WhatsApp CRM…`);
      if (onSuccess) {
        onSuccess();
      } else {
        window.location.href = '/dashboard';
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create demo');
      setSubmitting(false);
    }
  }

  return (
    <Card className={`border-primary/30 bg-gradient-to-br from-primary/5 via-card to-amber-500/5 ${className}`}>
      <CardHeader className={compact ? 'pb-3' : 'pb-4'}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Store className="h-4 w-4" />
            </div>
            <span>Demo My Business — See YOUR Shop in 5 Seconds</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
            <Sparkles className="h-3 w-3" />
            Instant
          </span>
        </div>
        <CardDescription className="text-xs">
          Enter any Indian shop details to auto-generate 28 +91 contacts, 18 Hinglish WhatsApp chats, ₹ pipeline deals, and broadcasts for that exact business.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="demo-biz-name" className="text-xs">
              Business Name
            </Label>
            <Input
              id="demo-biz-name"
              placeholder="e.g. Sharma Boutique"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
              className="h-9 text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="demo-biz-type" className="text-xs">
              Business Type
            </Label>
            <select
              id="demo-biz-type"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value as DemoBusinessType)}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt.value} value={bt.value}>
                  {bt.emoji} {bt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <Label htmlFor="demo-owner-name" className="text-xs">
              Owner Name
            </Label>
            <Input
              id="demo-owner-name"
              placeholder="e.g. Rajesh Sharma"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="h-9 text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="demo-city" className="text-xs">
              City
            </Label>
            <Input
              id="demo-city"
              placeholder="e.g. Nagpur"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-9 text-sm"
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <Button
              type="submit"
              disabled={submitting}
              className="h-9 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Your Shop Demo…
                </>
              ) : (
                <>
                  Create My Demo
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

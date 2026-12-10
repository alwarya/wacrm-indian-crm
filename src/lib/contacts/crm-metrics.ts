export type LeadScore = 'Hot' | 'Warm' | 'Cold';

export interface ContactCrmMetrics {
  totalSpent: number;
  lastOrder: string | null;
  leadScore: LeadScore;
}

export function computeContactCrmMetrics(params: {
  lastContactedAt?: string | null;
  createdAt?: string | null;
  deals: Array<{
    title?: string | null;
    value?: number | null;
    status?: string | null;
    created_at?: string | null;
  }>;
}): ContactCrmMetrics {
  const { lastContactedAt, createdAt, deals } = params;
  const wonDeals = deals.filter((d) => d.status === 'won');
  const openDeals = deals.filter((d) => d.status === 'open');
  const totalSpent = wonDeals.reduce((sum, d) => sum + Number(d.value ?? 0), 0);
  const lastOrder = wonDeals[0]?.title ?? deals[0]?.title ?? null;

  const hasHighValueDeal =
    openDeals.some((d) => Number(d.value ?? 0) >= 10000) || totalSpent >= 10000;
  const refDate = lastContactedAt || createdAt;
  const ageHours = refDate
    ? (Date.now() - new Date(refDate).getTime()) / (60 * 60 * 1000)
    : 9999;

  let leadScore: LeadScore = 'Cold';
  if (hasHighValueDeal || ageHours <= 24) {
    leadScore = 'Hot';
  } else if (deals.length > 0 || ageHours <= 24 * 7) {
    leadScore = 'Warm';
  }

  return { totalSpent, lastOrder, leadScore };
}

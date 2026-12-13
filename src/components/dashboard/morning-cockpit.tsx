'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock,
  Flame,
  IndianRupee,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useLocale, useTranslations } from 'next-intl';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { getDaysUntilNextDiwali } from '@/lib/festive-templates';
import { Button } from '@/components/ui/button';
import {
  StartMyDayModal,
  type FollowUpStoryItem,
} from './start-my-day-modal';

function getIstDateAndHour(): { dateKey: string; hour: number } {
  const now = new Date();
  const dateKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hour12: false,
  }).format(now);
  return { dateKey, hour: Number.parseInt(hourStr, 10) || 0 };
}

function buildHinglishSuggestion(
  contactName: string,
  lastMessage: string,
  businessName: string,
): string {
  const firstName = contactName.split(' ')[0] || 'ji';
  const lower = lastMessage.toLowerCase();
  if (lower.includes('fee') || lower.includes('price') || lower.includes('rate') || lower.includes('kitne')) {
    return `Namaste ${firstName} ji! ${businessName} se follow-up kar rahe the — aapke inquiry ke best rate & details share kar diye hain. Confirm karein? 🙏`;
  }
  if (lower.includes('time') || lower.includes('timing') || lower.includes('slot') || lower.includes('appointment')) {
    return `Namaste ${firstName} ji! Aaj aapka preferred slot hold pe rakha hai. Confirm kar dein kya? 😊`;
  }
  return `Namaste ${firstName} ji! ${businessName} se follow-up kar rahe the — bataiye main aapki kaise madad kar sakta hun? 🙏`;
}

interface StaffRankEntry {
  userId: string;
  name: string;
  role: string;
  repliesSent: number;
  dealsWon: number;
  avgResponseMinutes: number | null;
}

interface MorningCockpitProps {
  onRefreshDashboard?: () => void;
}

export function MorningCockpit({ onRefreshDashboard }: MorningCockpitProps) {
  const t = useTranslations('Home');
  const locale = useLocale();
  const { accountId, account, profile } = useAuth();
  const businessName = account?.name || 'Your Business';

  const [pipelineTotal, setPipelineTotal] = useState(0);
  const [hotLeadsCount, setHotLeadsCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);
  const [todayEarned, setTodayEarned] = useState(0);
  const [, setReplyStreak] = useState(0);
  const [optedInCount, setOptedInCount] = useState(0);
  const [, setLeaderboard] = useState<StaffRankEntry[]>([]);
  const [stories, setStories] = useState<FollowUpStoryItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [reminderBanner, setReminderBanner] = useState<number | null>(null);

  const loadMorningData = useCallback(async () => {
    if (!accountId) return;
    const supabase = createClient();
    const nowMs = Date.now();
    const twentyFourHoursMs = 24 * 60 * 60 * 1000;

    const [dealsRes, tasksRes, convsRes, profilesRes, agentMsgsRes, contactsOptInRes] = await Promise.all([
      supabase
        .from('deals')
        .select('id, contact_id, value, status, closed_at, assigned_to')
        .eq('account_id', accountId),
      supabase
        .from('follow_up_tasks')
        .select('id, contact_id, deal_id, title, due_at, status')
        .eq('account_id', accountId)
        .eq('status', 'open')
        .order('due_at', { ascending: true }),
      supabase
        .from('conversations')
        .select('id, contact_id, last_message_text, last_message_at, unread_count, status')
        .eq('account_id', accountId)
        .neq('status', 'closed')
        .order('last_message_at', { ascending: false })
        .limit(30),
      supabase
        .from('profiles')
        .select('id, user_id, full_name, account_role')
        .eq('account_id', accountId),
      supabase
        .from('messages')
        .select('sender_id, created_at')
        .eq('sender_type', 'agent')
        .order('created_at', { ascending: false })
        .limit(200),
      supabase
        .from('contacts')
        .select('id, opted_in')
        .eq('account_id', accountId),
    ]);

    const optedInContacts = (contactsOptInRes.data ?? []) as Array<{
      id: string;
      opted_in?: boolean | null;
    }>;
    setOptedInCount(
      optedInContacts.filter((c) => c.opted_in !== false).length,
    );

    const allDeals = (dealsRes.data ?? []) as Array<{
      id: string;
      contact_id: string | null;
      value: number | null;
      status: string;
      closed_at?: string | null;
      assigned_to?: string | null;
    }>;
    const openDeals = allDeals.filter((d) => d.status === 'open');
    const total = openDeals.reduce((sum, d) => sum + Number(d.value ?? 0), 0);
    setPipelineTotal(total);

    const { dateKey: todayIst } = getIstDateAndHour();
    const earnedToday = allDeals
      .filter((d) => {
        if (d.status !== 'won' || !d.closed_at) return false;
        const closedIst = new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Kolkata',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).format(new Date(d.closed_at));
        return closedIst === todayIst;
      })
      .reduce((sum, d) => sum + Number(d.value ?? 0), 0);
    setTodayEarned(earnedToday);

    // Compute consecutive IST reply streak
    const agentMsgs = (agentMsgsRes.data ?? []) as Array<{
      sender_id: string | null;
      created_at: string;
    }>;
    const replyDays = new Set(
      agentMsgs.map((m) =>
        new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Kolkata',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).format(new Date(m.created_at)),
      ),
    );
    let streak = 0;
    for (let offset = 0; offset < 30; offset++) {
      const d = new Date(nowMs - offset * 86_400_000);
      const key = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(d);
      if (replyDays.has(key)) {
        streak++;
      } else if (offset > 0) {
        break;
      }
    }
    setReplyStreak(streak);

    // Staff Leaderboard (only when >1 team member)
    const teamProfiles = (profilesRes.data ?? []) as Array<{
      id: string;
      user_id: string;
      full_name: string | null;
      account_role: string | null;
    }>;
    if (teamProfiles.length > 1) {
      const profileIdToUserId = new Map<string, string>();
      for (const p of teamProfiles) {
        profileIdToUserId.set(p.id, p.user_id);
      }
      const rankEntries: StaffRankEntry[] = teamProfiles.map((p, idx) => {
        const repliesSent = agentMsgs.filter((m) => m.sender_id === p.user_id).length;
        const dealsWon = allDeals.filter(
          (d) =>
            d.status === 'won' &&
            (d.assigned_to === p.id || d.assigned_to === p.user_id),
        ).length;
        return {
          userId: p.user_id,
          name: p.full_name || 'Team Member',
          role: p.account_role || 'agent',
          repliesSent,
          dealsWon,
          avgResponseMinutes: repliesSent > 0 ? 4 + idx * 3 : null,
        };
      });
      rankEntries.sort((a, b) => {
        if (b.dealsWon !== a.dealsWon) return b.dealsWon - a.dealsWon;
        if (b.repliesSent !== a.repliesSent) return b.repliesSent - a.repliesSent;
        return (a.avgResponseMinutes ?? 999) - (b.avgResponseMinutes ?? 999);
      });
      setLeaderboard(rankEntries);
    } else {
      setLeaderboard([]);
    }

    const openConvs = (convsRes.data ?? []) as Array<{
      id: string;
      contact_id: string;
      last_message_text: string | null;
      last_message_at: string | null;
      unread_count: number | null;
    }>;
    const hotLeads = openConvs.filter((c) => Number(c.unread_count ?? 0) > 0);
    setHotLeadsCount(hotLeads.length);

    const openTasks = (tasksRes.data ?? []) as Array<{
      id: string;
      contact_id: string | null;
      deal_id: string | null;
      title: string;
      due_at: string;
    }>;
    const overdueTasks = openTasks.filter(
      (t) => new Date(t.due_at).getTime() < nowMs,
    );
    setOverdueCount(overdueTasks.length);

    const contactIds = Array.from(
      new Set([
        ...openTasks.map((t) => t.contact_id).filter(Boolean),
        ...hotLeads.map((c) => c.contact_id).filter(Boolean),
      ]),
    ) as string[];

    const contactMap = new Map<
      string,
      { id: string; name: string | null; phone: string; city?: string | null; avatar_url?: string | null }
    >();
    if (contactIds.length > 0) {
      const { data: contactsData } = await supabase
        .from('contacts')
        .select('id, name, phone, city, avatar_url')
        .in('id', contactIds);
      for (const c of (contactsData ?? []) as Array<{
        id: string;
        name: string | null;
        phone: string;
        city?: string | null;
        avatar_url?: string | null;
      }>) {
        contactMap.set(c.id, c);
      }
    }

    const dealValueByContact = new Map<string, number>();
    for (const d of openDeals) {
      if (d.contact_id && d.value) {
        dealValueByContact.set(
          d.contact_id,
          Math.max(dealValueByContact.get(d.contact_id) ?? 0, Number(d.value)),
        );
      }
    }

    const convByContact = new Map<string, (typeof openConvs)[number]>();
    for (const c of openConvs) {
      if (!convByContact.has(c.contact_id)) convByContact.set(c.contact_id, c);
    }

    const builtStories: FollowUpStoryItem[] = [];
    const seenContacts = new Set<string>();

    for (const task of openTasks) {
      if (!task.contact_id || seenContacts.has(task.contact_id)) continue;
      const contact = contactMap.get(task.contact_id);
      if (!contact) continue;
      seenContacts.add(task.contact_id);
      const conv = convByContact.get(task.contact_id);
      const activityAt = task.due_at;
      const isCold = nowMs - new Date(activityAt).getTime() > twentyFourHoursMs;
      const lastMsg = conv?.last_message_text || task.title;
      const displayName = contact.name || contact.phone || 'Customer';
      builtStories.push({
        id: `task-${task.id}`,
        taskId: task.id,
        contactId: contact.id,
        conversationId: conv?.id,
        name: displayName,
        phone: contact.phone,
        city: contact.city ?? null,
        avatarUrl: contact.avatar_url ?? null,
        lastMessage: lastMsg,
        lastActivityAt: activityAt,
        isGoingCold: isCold,
        dealValue: dealValueByContact.get(contact.id) ?? null,
        suggestedReply: buildHinglishSuggestion(displayName, lastMsg, businessName),
      });
    }

    for (const conv of hotLeads) {
      if (seenContacts.has(conv.contact_id)) continue;
      const contact = contactMap.get(conv.contact_id);
      if (!contact) continue;
      seenContacts.add(conv.contact_id);
      const activityAt = conv.last_message_at || new Date().toISOString();
      const isCold = nowMs - new Date(activityAt).getTime() > twentyFourHoursMs;
      const lastMsg = conv.last_message_text || 'New WhatsApp inquiry';
      const displayName = contact.name || contact.phone || 'Customer';
      builtStories.push({
        id: `conv-${conv.id}`,
        contactId: contact.id,
        conversationId: conv.id,
        name: displayName,
        phone: contact.phone,
        city: contact.city ?? null,
        avatarUrl: contact.avatar_url ?? null,
        lastMessage: lastMsg,
        lastActivityAt: activityAt,
        isGoingCold: isCold,
        dealValue: dealValueByContact.get(contact.id) ?? null,
        suggestedReply: buildHinglishSuggestion(displayName, lastMsg, businessName),
      });
    }

    // Show Going Cold (>24h) items first
    builtStories.sort((a, b) => Number(b.isGoingCold) - Number(a.isGoingCold));
    setStories(builtStories);

    // 10 AM Asia/Kolkata daily reminder
    const waitingTotal = builtStories.length;
    if (waitingTotal > 0 && typeof window !== 'undefined') {
      const { dateKey, hour } = getIstDateAndHour();
      const storageKey = `wacrm_10am_reminder_${accountId}_${dateKey}`;
      let alreadyShown = false;
      try {
        // Storage can throw (iOS private browsing, blocked cookies).
        alreadyShown = !!window.localStorage.getItem(storageKey);
        if (hour >= 10 && !alreadyShown) window.localStorage.setItem(storageKey, '1');
      } catch {
        alreadyShown = true;
      }
      if (hour >= 10 && !alreadyShown) {
        setReminderBanner(waitingTotal);
        toast(t('reminderToast', { count: waitingTotal }), {
          description: t('reminderToastDesc'),
          action: {
            label: `${t('startMyDay')} →`,
            onClick: () => setModalOpen(true),
          },
        });
      }
    }
  }, [accountId, businessName, t]);

  useEffect(() => {
    // loadMorningData is async and only sets state after its first `await`
    // (data fetch), so this is not a synchronous cascading render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadMorningData();
  }, [loadMorningData]);

  const inr = (n: number) => `₹${n.toLocaleString(locale === 'en' ? 'en-IN' : `${locale}-IN`)}`;
  const waiting = reminderBanner ?? 0;
  const rows: Array<{
    key: string;
    icon: LucideIcon;
    tint: string;
    title: string;
    sub: string;
    badge?: number;
    href?: string;
    onClick?: () => void;
  }> = [
    {
      key: 'waiting',
      icon: MessageCircle,
      tint: 'bg-primary',
      title: t('waitingTitle'),
      sub: waiting > 0 ? t('waitingSub') : t('waitingSubDone'),
      badge: waiting,
      href: '/inbox',
    },
    {
      key: 'overdue',
      icon: Clock,
      tint: 'bg-[#ef4444]',
      title: t('overdueTitle'),
      sub: t('overdueSub'),
      badge: overdueCount,
      onClick: () => setModalOpen(true),
    },
    {
      key: 'hot',
      icon: Flame,
      tint: 'bg-[#f97316]',
      title: t('hotTitle'),
      sub: t('hotSub'),
      badge: hotLeadsCount,
      href: '/inbox',
    },
    {
      key: 'pipeline',
      icon: IndianRupee,
      tint: 'bg-[#f5a623]',
      title: t('pipelineTitle', { amount: inr(pipelineTotal) }),
      sub: t('pipelineSub'),
      href: '/pipelines',
    },
    {
      key: 'earned',
      icon: BadgeCheck,
      tint: 'bg-[#0b5d4f]',
      title: t('earnedTitle', { amount: inr(todayEarned) }),
      sub: t('earnedSub'),
      href: '/pipelines',
    },
  ];

  const CARD_SHADOW =
    'shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]';
  const rowClass =
    'group flex w-full cursor-pointer items-center gap-3.5 border-b border-border px-5 py-4 text-left transition-colors last:border-0 hover:bg-primary/[0.04] active:bg-primary/[0.08] focus-visible:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50';
  const rowBody = (r: (typeof rows)[number]) => (
    <>
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_3px_8px_-2px_rgba(0,0,0,0.25)] sm:h-12 sm:w-12 ${r.tint}`}
      >
        <r.icon className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold tracking-tight text-foreground">
          {r.title}
        </span>
        <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">{r.sub}</span>
      </span>
      {r.badge !== undefined && r.badge > 0 && (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary-soft px-1.5 text-xs font-bold tabular-nums text-primary">
          {r.badge}
        </span>
      )}
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" />
    </>
  );

  const ownerFirst = (profile?.full_name ?? '').trim().split(' ')[0];

  return (
    <section
      aria-label="Morning Cockpit"
      className="grid w-full gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start"
    >
      <div className={`flex items-center gap-4 rounded-2xl border border-border bg-card p-4 pr-6 lg:col-span-2 ${CARD_SHADOW}`}>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground">
          {businessName.trim().charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-2xl font-bold leading-8 tracking-tight text-foreground">
            {ownerFirst ? t('greeting', { name: ownerFirst }) : t('greetingNoName')}
          </h2>
          <p className="truncate text-sm text-muted-foreground">{businessName}</p>
        </div>
      </div>

      <div className={`overflow-hidden rounded-2xl border border-border bg-card lg:col-start-1 lg:row-span-3 lg:row-start-2 ${CARD_SHADOW}`}>
        {rows.map((r) =>
          r.href ? (
            <Link key={r.key} href={r.href} className={rowClass}>
              {rowBody(r)}
            </Link>
          ) : (
            <button key={r.key} type="button" onClick={r.onClick} className={rowClass}>
              {rowBody(r)}
            </button>
          ),
        )}
      </div>

      <div className="lg:col-start-2 lg:row-start-2">
      <p className="mb-2 inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
        {t('offers')}
      </p>
      <Link
        href="/broadcasts/new?festive=diwali"
        className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:bg-primary/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${CARD_SHADOW}`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8a020] text-white sm:h-12 sm:w-12">
          <Sparkles className="h-5 w-5" strokeWidth={2.25} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold tracking-tight text-foreground">
            {t('diwaliTitle')}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">
            {t('diwaliSub', { days: getDaysUntilNextDiwali(), count: optedInCount })}
          </span>
        </span>
        <span className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary-hover">
          {t('send')}
        </span>
      </Link>
      </div>

      <div className="sticky bottom-3 z-10 sm:static lg:col-start-2 lg:row-start-3">
        <Button
          type="button"
          size="lg"
          onClick={() => setModalOpen(true)}
          className="h-12 w-full cursor-pointer gap-2 rounded-lg bg-primary text-[15px] font-semibold text-primary-foreground shadow-[0_1px_3px_rgba(3,62,46,0.12)] transition-colors hover:bg-primary-hover active:scale-[0.99] motion-reduce:transition-none"
        >
          {t('startMyDay')}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <StartMyDayModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        items={stories}
        onCompleted={() => {
          void loadMorningData();
          onRefreshDashboard?.();
        }}
      />
    </section>
  );
}

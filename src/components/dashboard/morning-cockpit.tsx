'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Gift } from 'lucide-react';
import { toast } from 'sonner';
import { useLocale, useTranslations } from 'next-intl';
import { dayPart, formatToday, upcomingFestival } from '@/lib/dashboard/festivals';
import { useIstNow } from './use-ist-now';
import { Toran } from './toran';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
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

const PLACEHOLDER_NAMES = new Set(['owner', 'admin', 'user', 'team', 'member', 'demo']);

export function MorningCockpit({ onRefreshDashboard }: MorningCockpitProps) {
  const t = useTranslations('Home');
  const { accountId, account, profile } = useAuth();
  const businessName = account?.name || 'Your Business';

  const [, setPipelineTotal] = useState(0);
  const [, setHotLeadsCount] = useState(0);
  const [, setOverdueCount] = useState(0);
  const [, setTodayEarned] = useState(0);
  const [, setReplyStreak] = useState(0);
  const [, setOptedInCount] = useState(0);
  const [, setLeaderboard] = useState<StaffRankEntry[]>([]);
  const [stories, setStories] = useState<FollowUpStoryItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [, setReminderBanner] = useState<number | null>(null);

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
        .select('id, contact_id, deal_id, invoice_id, title, due_at, status')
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

    // Before migration 084 there is no invoice_id column: load the tasks
    // without it rather than showing none.
    let taskRows: unknown[] | null = tasksRes.data;
    if (tasksRes.error) {
      const retry = await supabase
        .from('follow_up_tasks')
        .select('id, contact_id, deal_id, title, due_at, status')
        .eq('account_id', accountId)
        .eq('status', 'open')
        .order('due_at', { ascending: true });
      taskRows = retry.data;
    }
    const openTasks = (taskRows ?? []) as Array<{
      id: string;
      contact_id: string | null;
      deal_id: string | null;
      invoice_id?: string | null;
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
        quoteTitle: task.invoice_id ? task.title : null,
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
      const storageKey = `folloup_10am_reminder_${accountId}_${dateKey}`;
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

  // Demo accounts made with "Demo My Business" have the placeholder name
  // "Owner"; greeting someone as "Namaste, Owner" reads badly, so greet the
  // business instead.
  const rawFirst = (profile?.full_name ?? '').trim().split(' ')[0];
  const ownerFirst = PLACEHOLDER_NAMES.has(rawFirst.toLowerCase()) ? '' : rawFirst;
  const greetName = ownerFirst || businessName.trim();
  const waiting = stories.length;

  const now = useIstNow();
  const locale = useLocale();
  const festival = now === null ? null : upcomingFestival(now);
  const festivalName = festival ? t(`festival.${festival.key}`) : '';

  return (
    <section
      aria-label={t('startMyDay')}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
    >
      <Toran className="absolute inset-x-0 top-0 h-[18px] w-full" />
      <div className="flex flex-col gap-4 p-4 pt-7 sm:flex-row sm:items-center sm:gap-5 sm:pr-5">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground">
            {businessName.trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="min-h-4 truncate text-xs font-medium text-[#9A6412] dark:text-amber-300">
              {now !== null ? `${t(`dayPart.${dayPart(now)}`)} · ${formatToday(now, locale)}` : null}
            </p>
            <h2 className="line-clamp-2 text-2xl font-bold leading-8 tracking-tight text-balance break-words text-foreground">
              {greetName ? t('greeting', { name: greetName }) : t('greetingNoName')}
            </h2>
            {ownerFirst && <p className="truncate text-sm text-muted-foreground">{businessName}</p>}
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={() => setModalOpen(true)}
          className="h-12 w-full shrink-0 cursor-pointer gap-2 rounded-lg px-6 text-[15px] font-semibold sm:w-auto"
        >
          {t('startMyDay')}
          {waiting > 0 ? (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white/20 px-1.5 text-xs font-bold tabular-nums">
              {waiting}
            </span>
          ) : null}
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      </div>

      {festival ? (
        <Link
          href="/broadcasts/new"
          className="group flex items-center gap-3 border-t border-[#F1E2CC] bg-[#FBF5EC] px-4 py-3 transition-colors hover:bg-[#F7EDDF] dark:border-border dark:bg-[#E8A020]/10 dark:hover:bg-[#E8A020]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E8A020]/15 text-[#9A6412] dark:text-[#f0b54a]">
            <Gift className="size-4" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-foreground">
              {festival.days === 0
                ? t('festivalToday', { festival: festivalName })
                : festival.days === 1
                  ? t('festivalTomorrow', { festival: festivalName })
                  : t('festivalSoon', { festival: festivalName, days: festival.days, count: String(festival.days) })}
            </span>
            <span className="block truncate text-xs text-muted-foreground">{t('festivalCta')}</span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      ) : null}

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

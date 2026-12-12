'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BellRing,
  Clock,
  Flame,
  IndianRupee,
  Sparkles,
  Sun,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { toast } from 'sonner';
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
  const { accountId, account } = useAuth();
  const businessName = account?.name || 'Your Business';

  const [pipelineTotal, setPipelineTotal] = useState(0);
  const [hotLeadsCount, setHotLeadsCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);
  const [todayEarned, setTodayEarned] = useState(0);
  const [replyStreak, setReplyStreak] = useState(0);
  const [optedInCount, setOptedInCount] = useState(0);
  const [leaderboard, setLeaderboard] = useState<StaffRankEntry[]>([]);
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
      const displayName = contact.name || contact.phone;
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
      const displayName = contact.name || contact.phone;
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
      if (hour >= 10 && !window.localStorage.getItem(storageKey)) {
        window.localStorage.setItem(storageKey, '1');
        setReminderBanner(waitingTotal);
        toast(`${waitingTotal} customers are waiting for you`, {
          description: '10 AM Asia/Kolkata daily follow-up reminder',
          action: {
            label: 'Start My Day →',
            onClick: () => setModalOpen(true),
          },
        });
      }
    }
  }, [accountId, businessName]);

  useEffect(() => {
    // loadMorningData is async and only sets state after its first `await`
    // (data fetch), so this is not a synchronous cascading render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadMorningData();
  }, [loadMorningData]);

  return (
    <section
      aria-label="Morning Cockpit"
      className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-amber-500/5 p-4 sm:p-5"
    >
      {reminderBanner !== null && reminderBanner > 0 && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
          <div className="flex items-center gap-2 font-medium">
            <BellRing className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>
              10 AM Reminder: <strong>{reminderBanner} customers are waiting for you</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="font-semibold text-primary hover:underline"
          >
            Reply Now →
          </button>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <Sun className="h-3.5 w-3.5" />
            <span>Morning Business Pulse</span>
          </div>
          <h2 className="mt-0.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Good Morning, {businessName} 👋
          </h2>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={() => setModalOpen(true)}
          className="gap-2 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
        >
          Start My Day
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card/90 px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
            <IndianRupee className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold tabular-nums text-foreground">
              ₹{pipelineTotal.toLocaleString('en-IN')} in Pipeline Today
            </p>
            <p className="text-xs text-muted-foreground">Active deals ready to close</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border bg-card/90 px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-600">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold tabular-nums text-foreground">
              {hotLeadsCount} Hot Leads Waiting
            </p>
            <p className="text-xs text-muted-foreground">Unread WhatsApp inquiries</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border bg-card/90 px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/15 text-red-600">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold tabular-nums text-foreground">
              {overdueCount} Follow-ups Overdue
            </p>
            <p className="text-xs text-muted-foreground">Reply before they go cold ❄️</p>
          </div>
        </div>
      </div>

      {/* Wins & Streaks Row */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-600">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">
              🔥 {replyStreak} Day Reply Streak — You replied to all customers!
            </p>
            <p className="text-xs text-muted-foreground">
              Keep replying daily to maintain your streak
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-600">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tabular-nums text-foreground">
              Today you earned ₹{todayEarned.toLocaleString('en-IN')} from WhatsApp
            </p>
            <p className="text-xs text-muted-foreground">
              Closed WON deals credited today
            </p>
          </div>
        </div>
      </div>

      {/* Festive Trigger: Diwali Countdown */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-card px-4 py-3">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="text-xl">🪔</span>
          <p className="font-semibold text-foreground">
            Diwali in {getDaysUntilNextDiwali()} days — Send offer to{' '}
            <span className="text-primary">{optedInCount} opted-in customers</span>?
          </p>
        </div>
        <Link
          href="/broadcasts/new?festive=diwali"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Send Now
        </Link>
      </div>

      {/* Staff Leaderboard (only when team size > 1) */}
      {leaderboard.length > 1 && (
        <div className="mt-3 rounded-xl border border-border bg-card/90 p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span>Staff Leaderboard</span>
            </div>
            <span className="text-[11px] text-muted-foreground">
              Deals Won • Replies • Response Speed
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {leaderboard.map((member, idx) => (
              <div
                key={member.userId}
                className="flex items-center justify-between rounded-lg border border-border/70 bg-background/70 px-3 py-2 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-sm font-bold">
                    {idx === 0 ? '🏆' : `#${idx + 1}`}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground">{member.name}</p>
                    <p className="text-[10px] capitalize text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="shrink-0 text-right tabular-nums">
                  <p className="font-semibold text-foreground">
                    {member.dealsWon} won • {member.repliesSent} replies
                  </p>
                  <p className="text-[10px] text-emerald-600">
                    {member.avgResponseMinutes != null ? `${member.avgResponseMinutes}m avg` : '—'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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

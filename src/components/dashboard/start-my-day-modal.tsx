'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Phone,
  Send,
  SkipForward,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { isDemoModeBrowser } from '@/lib/demo/mode';
import { WINDOW_CLOSED_CODE, WINDOW_CLOSED_MESSAGE_HINGLISH } from '@/lib/whatsapp/service-window';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export interface FollowUpStoryItem {
  id: string;
  taskId?: string;
  contactId: string;
  conversationId?: string;
  name: string;
  phone: string;
  city?: string | null;
  avatarUrl?: string | null;
  lastMessage: string;
  lastActivityAt: string;
  isGoingCold: boolean;
  dealValue?: number | null;
  suggestedReply: string;
}

interface StartMyDayModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: FollowUpStoryItem[];
  onCompleted: () => void;
}

export async function resolveFollowUpTargets(
  item: FollowUpStoryItem,
  accountId: string | null,
): Promise<{ conversation_id?: string; contact_id?: string }> {
  const conversationId = item.conversationId?.trim() || undefined;
  let contactId = item.contactId?.trim() || undefined;

  if (!conversationId && !contactId && item.phone) {
    try {
      const supabase = createClient();
      let query = supabase
        .from('contacts')
        .select('id')
        .eq('phone', item.phone)
        .limit(1);
      if (accountId) {
        query = query.eq('account_id', accountId);
      }
      const { data } = await query.maybeSingle();
      if (data && typeof (data as { id?: unknown }).id === 'string') {
        contactId = (data as { id: string }).id;
      }
    } catch {
      // Fall back to whatever target we already have
    }
  }

  return {
    ...(conversationId ? { conversation_id: conversationId } : {}),
    ...(contactId ? { contact_id: contactId } : {}),
  };
}

function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Request timed out')), ms),
    ),
  ]);
}

export function StartMyDayModal({
  open,
  onOpenChange,
  items,
  onCompleted,
}: StartMyDayModalProps) {
  const { user, accountId, isDemoMode } = useAuth();
  const [index, setIndex] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [contactedCount, setContactedCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const sendingLockRef = useRef(false);

  const isDone = items.length === 0 || index >= items.length;
  const current = !isDone ? items[index] : null;

  useEffect(() => {
    if (open) {
      setIndex(0);
      setContactedCount(0);
      sendingLockRef.current = false;
      setBusy(false);
    }
  }, [open]);

  useEffect(() => {
    if (current) {
      setReplyText(current.suggestedReply);
    }
  }, [current]);

  async function markTaskDone(taskId?: string) {
    if (!taskId) return;
    const supabase = createClient();
    await supabase
      .from('follow_up_tasks')
      .update({ status: 'done' })
      .eq('id', taskId);
  }

  async function persistDemoSendInBackground(params: {
    item: FollowUpStoryItem;
    targets: { conversation_id?: string; contact_id?: string };
    text: string;
    t0: number;
  }) {
    const { item, targets, text, t0 } = params;
    const supabase = createClient();
    const nowIso = new Date().toISOString();
    let convId = targets.conversation_id;

    try {
      if (!convId && targets.contact_id && accountId) {
        const { data: existingConv } = await withTimeout(
          supabase
            .from('conversations')
            .select('id')
            .eq('account_id', accountId)
            .eq('contact_id', targets.contact_id)
            .maybeSingle(),
          3000,
        );
        if (existingConv && typeof (existingConv as { id?: unknown }).id === 'string') {
          convId = (existingConv as { id: string }).id;
        } else {
          const { data: createdConv } = await withTimeout(
            supabase
              .from('conversations')
              .insert({
                account_id: accountId,
                user_id: user?.id ?? null,
                contact_id: targets.contact_id,
                status: 'open',
                last_message_text: text,
                last_message_at: nowIso,
                last_reply_at: nowIso,
                unread_count: 0,
              })
              .select('id')
              .single(),
            3000,
          );
          if (createdConv && typeof (createdConv as { id?: unknown }).id === 'string') {
            convId = (createdConv as { id: string }).id;
          }
        }
      }

      const ops: PromiseLike<unknown>[] = [];
      if (convId) {
        ops.push(
          supabase.from('messages').insert({
            conversation_id: convId,
            sender_type: 'agent',
            sender_id: user?.id ?? null,
            content_type: 'text',
            content_text: text,
            status: 'delivered',
            is_internal: false,
            ai_generated: false,
            created_at: nowIso,
          }),
        );
        ops.push(
          supabase
            .from('conversations')
            .update({
              last_message_text: text,
              last_message_at: nowIso,
              last_reply_at: nowIso,
              unread_count: 0,
            })
            .eq('id', convId),
        );
      }
      if (item.taskId) {
        ops.push(
          supabase
            .from('follow_up_tasks')
            .update({ status: 'done' })
            .eq('id', item.taskId),
        );
      }

      await withTimeout(Promise.all(ops), 3000);
      console.debug('[StartMyDay] Demo background persist complete', {
        ms: Math.round(performance.now() - t0),
        convId,
      });
    } catch (err) {
      console.warn('[StartMyDay] Demo background persist failed:', err);
      toast.error('Could not save, try again');
    }
  }

  async function handleSend() {
    const text = replyText.trim();
    if (!current || !text || busy || sendingLockRef.current) return;
    sendingLockRef.current = true;
    setBusy(true);

    const t0 = performance.now();
    try {
      const targets =
        current.conversationId || current.contactId
          ? {
              ...(current.conversationId ? { conversation_id: current.conversationId } : {}),
              ...(current.contactId ? { contact_id: current.contactId } : {}),
            }
          : await resolveFollowUpTargets(current, accountId);

      const tResolve = Math.round(performance.now() - t0);
      if (!targets.conversation_id && !targets.contact_id) {
        toast.error('Could not send - conversation not found. Try opening this chat in Inbox.');
        return;
      }

      const payload = {
        ...targets,
        message_type: 'text' as const,
        content_text: text,
        body: text,
      };
      console.debug('[StartMyDay] Send payload:', { ...payload, resolveMs: tResolve });

      const demoActive = isDemoMode || isDemoModeBrowser();
      if (demoActive) {
        // Optimistic instant UI advance (<500ms perceived); persist in background
        const itemSnapshot = current;
        setContactedCount((c) => c + 1);
        setIndex((i) => i + 1);
        toast.success('Message sent in Demo ✅');
        void persistDemoSendInBackground({
          item: itemSnapshot,
          targets,
          text,
          t0,
        });
        return;
      }

      // Live mode: call official WhatsApp Cloud API send route
      const res = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...targets,
          message_type: 'text',
          content_text: text,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const rawErr = String(err?.error ?? '');
        if (err?.code === WINDOW_CLOSED_CODE) {
          throw new Error(WINDOW_CLOSED_MESSAGE_HINGLISH);
        }
        if (
          res.status === 400 ||
          res.status === 404 ||
          /conversation_id|contact_id|message_type|not found/i.test(rawErr)
        ) {
          throw new Error(
            'Could not send - conversation not found. Try opening this chat in Inbox.',
          );
        }
        throw new Error('Could not send message right now. Please try again.');
      }

      await markTaskDone(current.taskId);
      setContactedCount((c) => c + 1);
      toast.success(`Sent reply to ${current.name}`);
      setIndex((i) => i + 1);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : 'Could not send - conversation not found. Try opening this chat in Inbox.',
      );
    } finally {
      sendingLockRef.current = false;
      setBusy(false);
    }
  }

  async function handleMarkDone() {
    if (!current || busy) return;
    setBusy(true);
    try {
      setContactedCount((c) => c + 1);
      setIndex((i) => i + 1);
      toast.success(`Marked ${current.name} done`);
      void markTaskDone(current.taskId);
    } finally {
      setBusy(false);
    }
  }

  function handleSkip() {
    if (busy) return;
    setIndex((i) => i + 1);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Start My Day Follow-ups</DialogTitle>
        </DialogHeader>

        {/* Story progress bars */}
        {items.length > 0 && (
          <div className="flex gap-1 bg-muted/40 px-4 pt-4">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  idx < index
                    ? 'bg-emerald-500'
                    : idx === index
                      ? 'bg-primary'
                      : 'bg-border'
                }`}
              />
            ))}
          </div>
        )}

        {isDone ? (
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-foreground">
                Day Complete 🎉 You contacted {contactedCount} customer{contactedCount === 1 ? '' : 's'}
              </h3>
              <p className="text-sm text-muted-foreground">
                Badhiya kaam! Aapke saare pending follow-ups clear ho gaye hain.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onCompleted();
              }}
              className="mt-2 w-full"
            >
              Back to Dashboard
            </Button>
          </div>
        ) : current ? (
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-medium">
                Follow-up {index + 1} of {items.length}
              </span>
              {current.isGoingCold && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-600 dark:text-red-400">
                  <Snowflake className="h-3 w-3" />
                  Going Cold ❄️ - Message now or lose them
                </span>
              )}
            </div>

            {/* Customer Card */}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/30 p-3">
              <Avatar className="h-12 w-12 shrink-0">
                <AvatarImage src={current.avatarUrl ?? undefined} alt={current.name} />
                <AvatarFallback className="bg-primary/15 font-bold text-primary">
                  {(current.name ?? '').charAt(0).toUpperCase() || '#'}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-semibold text-foreground">{current.name}</p>
                  {current.dealValue ? (
                    <span className="shrink-0 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      ₹{current.dealValue.toLocaleString('en-IN')}
                    </span>
                  ) : null}
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Phone className="h-3 w-3" />
                  <span>{current.phone}</span>
                  {current.city ? <span>• {current.city}</span> : null}
                </p>
              </div>
            </div>

            {/* Last Customer Message */}
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Last Customer Message
              </p>
              <div className="rounded-lg border border-border bg-card p-3 text-sm text-foreground">
                “{current.lastMessage}”
              </div>
            </div>

            {/* AI Suggested Hinglish Reply */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI-Suggested Hinglish Reply (Editable)</span>
              </div>
              <Textarea
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="resize-none text-sm"
              />
            </div>

            {/* Actions */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={handleSkip}
                className="gap-1.5"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Skip
              </Button>
              <Button
                type="button"
                variant="secondary"
                disabled={busy}
                onClick={() => void handleMarkDone()}
                className="gap-1.5"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Done
              </Button>
              <Button
                type="button"
                disabled={busy || !replyText.trim()}
                onClick={() => void handleSend()}
                className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Send
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

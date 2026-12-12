'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, Plus, Trophy } from 'lucide-react';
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

export interface WonDealCelebrationInfo {
  dealId: string;
  title: string;
  value: number;
  contactId: string | null;
  conversationId: string | null;
  contactName: string;
  contactPhone: string;
}

interface WonCelebrationModalProps {
  deal: WonDealCelebrationInfo | null;
  onClose: () => void;
  onAddAnotherDeal: () => void;
}

function playCelebrationChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

function ConfettiOverlay({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ec4899', '#8b5cf6', '#f59e0b', '#10b981', '#3b82f6', '#ef4444'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.6,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let rafId = 0;
    let frames = 0;
    const draw = () => {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (frames < 180) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    rafId = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(rafId);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  );
}

export function WonCelebrationModal({
  deal,
  onClose,
  onAddAnotherDeal,
}: WonCelebrationModalProps) {
  const { user, accountId, account, isDemoMode } = useAuth();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    if (!deal) return;
    setSent(false);
    const biz = account?.name || 'our shop';
    const firstName = deal.contactName.split(' ')[0] || 'ji';
    setMessageText(
      `Namaste ${firstName} ji! 🙏 ${biz} se aapki deal confirm ho gayi hai (₹${deal.value.toLocaleString('en-IN')}). Bahut-bahut dhanyawad! Koi bhi help chahiye ho toh yahan message karein ✨`,
    );
    playCelebrationChime();
  }, [deal, account?.name]);

  async function handleSendThankYou() {
    if (!deal || !messageText.trim()) return;
    const text = messageText.trim();
    setSending(true);
    try {
      let conversationId = deal.conversationId || undefined;
      let contactId = deal.contactId || undefined;

      if (!conversationId && !contactId && deal.contactPhone) {
        const supabase = createClient();
        const { data: c } = await supabase
          .from('contacts')
          .select('id')
          .eq('phone', deal.contactPhone)
          .maybeSingle();
        if (c && typeof (c as { id?: unknown }).id === 'string') {
          contactId = (c as { id: string }).id;
        }
      }

      if (!conversationId && !contactId) {
        toast.error('Could not send - contact not found.');
        return;
      }

      const demoActive = isDemoMode || isDemoModeBrowser();
      if (demoActive) {
        const supabase = createClient();
        const nowIso = new Date().toISOString();

        if (!conversationId && contactId && accountId) {
          const { data: existingConv } = await supabase
            .from('conversations')
            .select('id')
            .eq('account_id', accountId)
            .eq('contact_id', contactId)
            .maybeSingle();
          if (existingConv && typeof (existingConv as { id?: unknown }).id === 'string') {
            conversationId = (existingConv as { id: string }).id;
          } else {
            const { data: createdConv } = await supabase
              .from('conversations')
              .insert({
                account_id: accountId,
                user_id: user?.id ?? null,
                contact_id: contactId,
                status: 'open',
                last_message_text: text,
                last_message_at: nowIso,
                last_reply_at: nowIso,
                unread_count: 0,
              })
              .select('id')
              .single();
            if (createdConv && typeof (createdConv as { id?: unknown }).id === 'string') {
              conversationId = (createdConv as { id: string }).id;
            }
          }
        }

        if (conversationId) {
          const { data: msg } = await supabase
            .from('messages')
            .insert({
              conversation_id: conversationId,
              sender_type: 'agent',
              sender_id: user?.id ?? null,
              content_type: 'text',
              content_text: text,
              status: 'sent',
              is_internal: false,
              ai_generated: false,
              created_at: nowIso,
            })
            .select('id')
            .maybeSingle();

          if (msg && typeof (msg as { id?: unknown }).id === 'string') {
            await supabase
              .from('messages')
              .update({ status: 'delivered' })
              .eq('id', (msg as { id: string }).id);
          }

          await supabase
            .from('conversations')
            .update({
              last_message_text: text,
              last_message_at: nowIso,
              last_reply_at: nowIso,
              unread_count: 0,
            })
            .eq('id', conversationId);
        }

        setSent(true);
        toast.success('Message sent in Demo ✅');
        return;
      }

      // Live Mode: official WhatsApp Cloud API
      const res = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(conversationId ? { conversation_id: conversationId } : {}),
          ...(contactId ? { contact_id: contactId } : {}),
          message_type: 'text',
          content_text: text,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (err?.code === WINDOW_CLOSED_CODE) {
          throw new Error(WINDOW_CLOSED_MESSAGE_HINGLISH);
        }
        throw new Error('Could not send - conversation not found. Try opening this chat in Inbox.');
      }
      setSent(true);
      toast.success(`Thank you sent to ${deal.contactName} on WhatsApp!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send thank you');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <ConfettiOverlay active={Boolean(deal)} />
      <Dialog open={Boolean(deal)} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md text-center">
          <DialogHeader>
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
              <Trophy className="h-8 w-8" />
            </div>
            <DialogTitle className="text-2xl font-extrabold text-foreground">
              ₹{(deal?.value ?? 0).toLocaleString('en-IN')} Sale Closed! 🎉
            </DialogTitle>
          </DialogHeader>

          {deal && (
            <div className="space-y-4 text-left">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-center">
                <p className="text-sm font-semibold text-foreground">{deal.title}</p>
                <p className="text-xs text-muted-foreground">
                  Customer: {deal.contactName} {deal.contactPhone ? `(${deal.contactPhone})` : ''}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Thank-You WhatsApp Message
                </p>
                <Textarea
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="resize-none text-sm"
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  disabled={sending || sent || !messageText.trim()}
                  onClick={() => void handleSendThankYou()}
                  className="flex-1 gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <MessageSquare className="h-4 w-4" />
                  )}
                  {sent ? 'Thank You Sent ✅' : 'Send Thank You on WhatsApp'}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    onClose();
                    onAddAnotherDeal();
                  }}
                  className="gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Add Another Deal
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

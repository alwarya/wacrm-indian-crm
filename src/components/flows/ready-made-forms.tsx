'use client';

import { Button } from '@/components/ui/button';

interface FormCard {
  slug: string;
  title: string;
  blurb: string;
  chat: { from: 'bot' | 'you'; text: string }[];
}

const FORMS: FormCard[] = [
  {
    slug: 'enquiry_form',
    title: 'Enquiry form',
    blurb: 'Collect name, need and budget from every new lead.',
    chat: [
      { from: 'bot', text: 'Aapka naam kya hai?' },
      { from: 'you', text: 'Aarav Sharma' },
      { from: 'bot', text: 'Aapko kis cheez ki zaroorat hai?' },
    ],
  },
  {
    slug: 'appointment_form',
    title: 'Appointment booking',
    blurb: 'Customers pick a day and time; you confirm the slot.',
    chat: [
      { from: 'bot', text: 'Kaunsa din suit karega?' },
      { from: 'you', text: 'Sunday' },
      { from: 'bot', text: 'Kaunsa time theek rahega?' },
    ],
  },
  {
    slug: 'feedback_form',
    title: 'Feedback form',
    blurb: 'Ask how it went after a purchase or visit.',
    chat: [
      { from: 'bot', text: 'Aapka experience kaisa raha?' },
      { from: 'you', text: 'Bahut accha 😍' },
      { from: 'bot', text: 'Shukriya! Ek line mein bataiye…' },
    ],
  },
];

/**
 * Ready-made forms that run inside the WhatsApp chat. Each one clones a
 * starter flow as a draft, so the owner can edit it, then switch it on.
 */
export function ReadyMadeForms({
  onUse,
  disabled,
}: {
  onUse: (slug: string) => void;
  disabled?: boolean;
}) {
  return (
    <section aria-label="Ready-made forms" className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-foreground">Ready-made forms</h2>
        <p className="text-xs text-muted-foreground">
          Customers fill these inside WhatsApp. You get the answers in the chat.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {FORMS.map((f) => (
          <div
            key={f.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]"
          >
            <div className="px-4 pt-3.5">
              <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{f.blurb}</p>
            </div>
            <div className="mx-3 mt-3 space-y-1.5 rounded-2xl bg-[#efeae2] bg-[url('/inbox-doodle.svg')] bg-repeat p-3 dark:bg-[#0b141a]">
              {f.chat.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.from === 'bot'
                      ? 'max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-1.5 text-[13px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]'
                      : 'ml-auto max-w-[75%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-1.5 text-[13px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]'
                  }
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="mt-auto p-3">
              <Button
                onClick={() => onUse(f.slug)}
                disabled={disabled}
                className="w-full cursor-pointer bg-gradient-to-b from-[#09a37f] to-[#008069] text-white hover:opacity-95"
              >
                Use this form
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

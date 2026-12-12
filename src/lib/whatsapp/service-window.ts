/**
 * WhatsApp Cloud API customer service window.
 *
 * Meta only lets a business send free-form messages (text, media,
 * interactive) within 24 hours of the customer's last inbound message.
 * Outside it, only an approved template message is accepted (Meta error
 * 131047). Templates are never blocked by the window.
 */

export const SERVICE_WINDOW_MS = 24 * 60 * 60 * 1000;

/** Machine code carried by SendMessageError / the dashboard send route. */
export const WINDOW_CLOSED_CODE = 'window_closed';

export const WINDOW_CLOSED_MESSAGE_EN =
  'The 24-hour WhatsApp window is closed for this customer. Send an approved template message instead.';

export const WINDOW_CLOSED_MESSAGE_HINGLISH =
  '24 ghante ka WhatsApp window band ho gaya hai 🔒 Ab sirf approved Template message bhej sakte ho — Templates se bhejo.';

export interface ServiceWindow {
  open: boolean;
  /** When the window closes (ISO), or null when the customer never wrote. */
  closesAt: string | null;
  /** Milliseconds left; 0 when closed. */
  msLeft: number;
}

export function getServiceWindow(
  lastInboundAt: string | null | undefined,
  now: number = Date.now()
): ServiceWindow {
  if (!lastInboundAt) return { open: false, closesAt: null, msLeft: 0 };
  const last = new Date(lastInboundAt).getTime();
  if (!Number.isFinite(last)) return { open: false, closesAt: null, msLeft: 0 };
  const closes = last + SERVICE_WINDOW_MS;
  const msLeft = Math.max(0, closes - now);
  return { open: msLeft > 0, closesAt: new Date(closes).toISOString(), msLeft };
}

/** Free-form kinds need an open window; only `template` is exempt. */
export function requiresOpenWindow(messageType: string): boolean {
  return messageType !== 'template';
}

/**
 * One rule for "has this account connected a WhatsApp number?", shared by
 * the dashboard (Connect WhatsApp card and popup, via /api/whatsapp/health),
 * the inbox strip and Settings > WhatsApp.
 *
 * Settings treats a saved row with a phone number ID as connected and then
 * checks the credentials with Meta. The `status` column is not a safe signal:
 * it only says whether the last save's optional /register step worked, so a
 * number that receives messages fine can still carry `status = 'disconnected'`.
 * Gating on it made the dashboard ask people to connect a number that was
 * already live.
 */
export interface SavedWhatsAppConfig {
  phone_number_id?: string | null
}

export function hasSavedWhatsAppNumber(
  config: SavedWhatsAppConfig | null | undefined,
): boolean {
  return Boolean(config?.phone_number_id?.trim())
}

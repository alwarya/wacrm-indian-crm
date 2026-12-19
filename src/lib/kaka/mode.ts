// When Kakaji runs. Everything is OFF unless the environment says so,
// so merging this code changes nothing on production by itself.
//
//   KAKA_ACCOUNT_ID    FolloUp's own account id (the account whose
//                      WhatsApp number shop owners message for a demo).
//                      Kakaji never runs for any other account.
//   KAKA_MODE          off (default) | mock | live
//                      mock: Kakaji works out every reply and saves the
//                      conversation state, but sends nothing to WhatsApp.
//                      The replies it would have sent are kept in
//                      kaka_sessions.mock_outbox and the server log.
//                      live: replies are sent through the official
//                      WhatsApp Business Cloud API.
//   KAKA_TEST_NUMBERS  optional, comma-separated numbers (digits, with
//                      country code). When set, Kakaji answers ONLY these
//                      numbers, in either mode. Use it to test live with
//                      your own phone before opening Kakaji to everyone.

export type KakaMode = 'off' | 'mock' | 'live'

/** Just the variables Kakaji reads; process.env fits. */
export type KakaEnv = Record<string, string | undefined>

export function kakaMode(env: KakaEnv = process.env): KakaMode {
  const m = (env.KAKA_MODE ?? '').trim().toLowerCase()
  return m === 'mock' || m === 'live' ? m : 'off'
}

/** True when Kakaji, not the normal AI auto-reply, owns inbound messages for this account. */
export function kakaHandlesAccount(accountId: string, env: KakaEnv = process.env): boolean {
  const target = (env.KAKA_ACCOUNT_ID ?? '').trim()
  return kakaMode(env) !== 'off' && target !== '' && target === accountId
}

/** Whether this sender may get Kakaji replies under KAKA_TEST_NUMBERS. */
export function kakaAllowsSender(phone: string | null | undefined, env: KakaEnv = process.env): boolean {
  const list = (env.KAKA_TEST_NUMBERS ?? '')
    .split(',')
    .map((n) => n.replace(/\D/g, ''))
    .filter(Boolean)
  if (list.length === 0) return true
  const digits = (phone ?? '').replace(/\D/g, '')
  return digits !== '' && list.some((n) => digits === n || digits.endsWith(n) || n.endsWith(digits))
}

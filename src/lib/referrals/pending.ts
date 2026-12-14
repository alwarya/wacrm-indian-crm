const KEY = 'folloup.ref'
const CODE_RE = /^WA-[A-Z]{3}-[0-9A-F]{6}$/

/** Remember a referral code from `/signup?ref=CODE` until the account exists. */
export function rememberReferral(raw: string | null): void {
  const code = (raw ?? '').trim().toUpperCase()
  if (!CODE_RE.test(code)) return
  try {
    window.localStorage.setItem(KEY, code)
  } catch {
    /* private mode: referral simply isn't tracked */
  }
}

/** Send a remembered code to the server once, then forget it. */
export async function claimPendingReferral(): Promise<void> {
  let code: string | null = null
  try {
    code = window.localStorage.getItem(KEY)
  } catch {
    return
  }
  if (!code) return
  try {
    const res = await fetch('/api/referrals/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    // Keep the code if the user wasn't signed in yet; drop it on any answer.
    if (res.status !== 401) window.localStorage.removeItem(KEY)
  } catch {
    /* try again on the next dashboard load */
  }
}

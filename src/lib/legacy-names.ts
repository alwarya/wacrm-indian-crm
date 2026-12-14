// Backward compatibility for the WACRM → FolloUp rename.
//
// Cookies and browser-storage keys used to start with `wacrm`. They now
// start with `folloup`. Browsers that visited before the rename still
// hold the old names, so:
//   - cookies are renamed by the middleware on the next request
//     (see migrateLegacyCookies below), and
//   - localStorage / sessionStorage keys are renamed by the boot script
//     in the root layout before React hydrates
//     (see LEGACY_STORAGE_MIGRATION_SCRIPT below).
// After that, all app code only ever reads the new names.
//
// Safe to delete once old cookies have expired (the longest one, the
// language cookie, lasts a year).

import type { NextRequest, NextResponse } from 'next/server'

export interface CookieRename {
  from: string
  to: string
  maxAge: number
  httpOnly?: boolean
}

const WEEK = 60 * 60 * 24 * 7
const YEAR = 60 * 60 * 24 * 365

/** Old cookie name → new cookie name. Kept as plain strings so the
 *  middleware doesn't import the modules that own each cookie. */
export const LEGACY_COOKIE_RENAMES: readonly CookieRename[] = [
  { from: 'wacrm_locale', to: 'folloup_locale', maxAge: YEAR },
  { from: 'wacrm_demo_mode', to: 'folloup_demo_mode', maxAge: WEEK },
  { from: 'wacrm_demo_user', to: 'folloup_demo_user', maxAge: WEEK },
  { from: 'wacrm_demo_business', to: 'folloup_demo_business', maxAge: WEEK },
  { from: 'wacrm_demo_ai', to: 'folloup_demo_ai', maxAge: WEEK, httpOnly: true },
]

/**
 * Copy any old-name cookie on the request to its new name, so the rest
 * of this request (middleware, server components, route handlers) sees
 * the new name. Returns the renames that happened; pass them to
 * applyLegacyCookieRenames() on the outgoing response so the browser
 * stores the new cookie and drops the old one.
 */
export function migrateLegacyCookies(request: NextRequest): CookieRename[] {
  const done: CookieRename[] = []
  for (const rename of LEGACY_COOKIE_RENAMES) {
    const old = request.cookies.get(rename.from)?.value
    if (old === undefined) continue
    if (!request.cookies.has(rename.to)) {
      request.cookies.set(rename.to, old)
    }
    request.cookies.delete(rename.from)
    done.push(rename)
  }
  return done
}

export function applyLegacyCookieRenames<T extends NextResponse>(
  response: T,
  renames: readonly CookieRename[],
  request: NextRequest,
): T {
  for (const rename of renames) {
    // Don't clobber a value the handler just set on this response.
    if (!response.cookies.get(rename.to)) {
      const value = request.cookies.get(rename.to)?.value
      if (value !== undefined) {
        response.cookies.set(rename.to, value, {
          path: '/',
          maxAge: rename.maxAge,
          sameSite: 'lax',
          httpOnly: rename.httpOnly ?? false,
          secure: rename.httpOnly ? process.env.NODE_ENV === 'production' : undefined,
        })
      }
    }
    response.cookies.set(rename.from, '', { path: '/', maxAge: 0 })
  }
  return response
}

/**
 * Inline script for the root layout. Renames every localStorage and
 * sessionStorage key that starts with `wacrm` (wacrm.theme,
 * wacrm:inbox:…, wacrm_10am_reminder_…) to the same key with `folloup`
 * in front, unless the new key already exists, then removes the old one.
 * Dependency-free ES5 so it can run before anything else on the page.
 */
export const LEGACY_STORAGE_MIGRATION_SCRIPT = `
  (function(){
    function move(s){
      if (!s) return;
      var keys = [];
      for (var i = 0; i < s.length; i++) {
        var k = s.key(i);
        if (k && k.indexOf('wacrm') === 0) keys.push(k);
      }
      for (var j = 0; j < keys.length; j++) {
        var oldKey = keys[j];
        var newKey = 'folloup' + oldKey.slice(5);
        if (s.getItem(newKey) === null) s.setItem(newKey, s.getItem(oldKey));
        s.removeItem(oldKey);
      }
    }
    try { move(window.localStorage); } catch (_e) {}
    try { move(window.sessionStorage); } catch (_e) {}
  })();
`

/**
 * Paths that only automated scanners ask for: environment and VCS
 * files, WordPress/PHP endpoints, server status pages and backup dumps.
 * FolloUp serves none of them, so middleware answers these with an
 * empty 404 before any auth or Supabase work, instead of rendering the
 * full not-found page (about 200 KB) for every bot hit.
 *
 * `/.well-known/*` is deliberately NOT matched (ACME, security.txt).
 */
const PROBE_PREFIX =
  /^\/(?:\.env|\.git|\.svn|\.hg|\.aws|\.ssh|\.docker|\.vscode|\.idea|\.DS_Store|wp-|wordpress(?:\/|$)|xmlrpc|phpmyadmin|pma(?:\/|$)|phpinfo|server-status|server-info|cgi-bin(?:\/|$)|vendor\/phpunit|actuator(?:\/|$)|backup)/i

const PROBE_SUFFIX = /\.(?:php\d?|asp|aspx|jsp|cgi|sql|bak|old|orig|swp|zip|tar|gz|tgz|7z|rar|env|ini|log|yml|yaml|config)$/i

export function isProbePath(pathname: string): boolean {
  let path = pathname
  try {
    path = decodeURIComponent(pathname)
  } catch {
    // Malformed escapes: match on the raw path.
  }
  // Chat attachments keep the uploader's file name, so a real document
  // can end in .log, .zip and the like. The route checks the session.
  if (path.startsWith('/api/media/')) return false
  return PROBE_PREFIX.test(path) || PROBE_SUFFIX.test(path)
}

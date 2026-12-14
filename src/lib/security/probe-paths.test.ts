import { describe, expect, it } from 'vitest'
import { isProbePath } from './probe-paths'

describe('isProbePath', () => {
  it.each([
    '/.env', '/.env.local', '/.env.production', '/.git/config', '/.git/HEAD',
    '/.aws/credentials', '/wp-admin', '/wp-login.php', '/xmlrpc.php',
    '/phpinfo.php', '/config.php', '/backup.zip', '/backup.sql', '/.DS_Store',
    '/server-status', '/cgi-bin/test', '/vendor/phpunit/x', '/old/site.bak',
    '/%2Eenv', '/WP-LOGIN.PHP',
  ])('flags %s', (path) => {
    expect(isProbePath(path)).toBe(true)
  })

  it.each([
    '/', '/login', '/signup', '/inbox', '/dashboard', '/settings', '/pricing',
    '/privacy', '/join/abc', '/api/whatsapp/webhook', '/api/v1/contacts',
    '/.well-known/security.txt', '/.well-known/acme-challenge/x',
    '/opus/encoderWorker.min.js', '/icon', '/billing', '/templates',
    '/%E0%A4%A',
    // Chat attachments keep the uploader's file name.
    '/api/media/chat-media/account-a/r/server.log',
    '/api/media/chat-media/account-a/r/photos.zip',
  ])('allows %s', (path) => {
    expect(isProbePath(path)).toBe(false)
  })
})

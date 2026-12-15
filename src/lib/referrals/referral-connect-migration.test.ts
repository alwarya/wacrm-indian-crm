import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
// The flat reward those historical migrations granted (081 replaced it).
const REFERRAL_REWARD_CREDITS = 2000

const sql = readFileSync(
  join(process.cwd(), 'supabase', 'migrations', '074_referral_credit_on_whatsapp_connect.sql'),
  'utf8',
)

describe('074_referral_credit_on_whatsapp_connect migration', () => {
  it('grants the same reward the app advertises', () => {
    expect(sql).toMatch(new RegExp(`referral_reward_credits\\(\\)[\\s\\S]*?SELECT ${REFERRAL_REWARD_CREDITS} \\$\\$`))
  })

  it('credits only when WhatsApp is connected', () => {
    expect(sql).toMatch(/after insert or update of status on whatsapp_config[\s\S]*?when \(new\.status = 'connected'\)/i)
    expect(sql).toMatch(/from whatsapp_config\s+where account_id = p_account_id and status = 'connected'/i)
  })

  it('no longer credits at sign-up with a caller-supplied amount', () => {
    expect(sql).toMatch(/drop function if exists public\.claim_referral\(uuid, text, integer\)/i)
    const claim = sql.slice(sql.search(/create or replace function public\.claim_referral/i))
    expect(claim).not.toMatch(/insert into credit_transactions/i)
  })

  it('keeps crediting server-side only', () => {
    expect(sql).toMatch(/revoke all on function public\.grant_referral_reward\(uuid\) from public, anon, authenticated/i)
    expect(sql).toMatch(/revoke all on function public\.claim_referral\(uuid, text\) from public, anon, authenticated/i)
  })
})

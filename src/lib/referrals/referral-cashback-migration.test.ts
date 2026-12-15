import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CREDIT_PRICE_INR } from '@/lib/billing/plans'
import { REFERRAL_CASHBACK_PERCENT } from './reward'

const sql = readFileSync(
  join(process.cwd(), 'supabase', 'migrations', '081_referral_cashback_on_first_payment.sql'),
  'utf8',
)

describe('081_referral_cashback_on_first_payment migration', () => {
  it('pays the same percent the app advertises, at the app credit price', () => {
    expect(sql).toMatch(new RegExp(`referral_cashback_percent\\(\\)[\\s\\S]*?SELECT ${REFERRAL_CASHBACK_PERCENT} \\$\\$`))
    expect(sql).toMatch(new RegExp(`/ 100\\.0 / ${Math.round(CREDIT_PRICE_INR * 100)}\\)`))
  })

  it('credits on the first paid payment, not on WhatsApp connect', () => {
    expect(sql).toMatch(/after update of status on payments[\s\S]*?when \(new\.status = 'paid' and old\.status is distinct from 'paid'\)/i)
    expect(sql).toMatch(/where account_id = p_account_id and status = 'paid'\s+order by paid_at, created_at\s+limit 1/i)
    expect(sql).toMatch(/drop trigger if exists whatsapp_config_credit_referral on whatsapp_config/i)
  })

  it('stays once per referred account and server-side only', () => {
    expect(sql).toMatch(/on conflict \(referred_account_id\) where kind = 'referral_reward' do nothing/i)
    expect(sql).toMatch(/revoke all on function public\.grant_referral_reward\(uuid\) from public, anon, authenticated/i)
  })
})

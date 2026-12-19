import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { REFERRAL_CASHBACK_PERCENT } from './reward'

const sql = readFileSync(
  join(process.cwd(), 'supabase', 'migrations', '081_referral_cashback_on_first_payment.sql'),
  'utf8',
)

describe('081_referral_cashback_on_first_payment migration', () => {
  it('was 20% at ₹0.20 a credit (086 turns it off)', () => {
    expect(sql).toMatch(/referral_cashback_percent\(\)[\s\S]*?SELECT 20 \$\$/)
    expect(sql).toMatch(/\/ 100\.0 \/ 20\)/)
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

const sql086 = readFileSync(
  join(process.cwd(), 'supabase', 'migrations', '086_no_per_chat_charge_no_referral_credit.sql'),
  'utf8',
)

describe('086_no_per_chat_charge_no_referral_credit migration', () => {
  it('pays the same referral credit percent the app uses: none', () => {
    expect(sql086).toMatch(new RegExp(`referral_cashback_percent\\(\\)[\\s\\S]*?SELECT ${REFERRAL_CASHBACK_PERCENT} \\$\\$`))
  })

  it('never charges a paid plan per chat, and stays server-side only', () => {
    expect(sql086).toMatch(/plan_id in \('pro', 'enterprise'\)\s+and a\.plan_expires_at > now\(\)\s+\) then\s+return 0;/i)
    expect(sql086).toMatch(/revoke all on function public\.charge_conversations\(uuid, text\[\]\) from public, anon, authenticated/i)
    expect(sql086).not.toMatch(/drop table|delete from|truncate/i)
  })
})

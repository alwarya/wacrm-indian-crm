import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
// The flat reward those historical migrations granted (081 replaced it).
const REFERRAL_REWARD_CREDITS = 2000

const sql = readFileSync(join(process.cwd(), 'supabase', 'migrations', '073_credit_ledger.sql'), 'utf8')

describe('073_credit_ledger migration', () => {
  it('lets clients read the ledger but never write it', () => {
    expect(sql).toMatch(/create policy credit_transactions_select on credit_transactions\s+for select/i)
    expect(sql).not.toMatch(/create policy \w+ on credit_transactions\s+for (insert|update|delete|all)/i)
    expect(sql).toMatch(/revoke insert, update, delete, truncate on credit_transactions from anon, authenticated/i)
  })

  it('only lets the service role credit a referral', () => {
    expect(sql).toMatch(/revoke all on function public\.claim_referral\(uuid, text, integer\) from public, anon, authenticated/i)
    expect(sql).toMatch(/auth\.role\(\), ''\) <> 'service_role'/i)
  })

  it('credits each referred business at most once', () => {
    expect(sql).toMatch(/create unique index if not exists \w+\s+on credit_transactions\(referred_account_id\)\s+where kind = 'referral_reward'/i)
  })

  it('backfills with the same reward the app grants', () => {
    expect(sql).toMatch(new RegExp(`select a\\.referred_by, ${REFERRAL_REWARD_CREDITS}, 'referral_reward'`, 'i'))
  })
})

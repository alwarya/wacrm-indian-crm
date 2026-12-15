import { createHash } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  __resetPhonePeTokenCache,
  createPhonePePayment,
  getPhonePeOrderStatus,
  isPhonePeOrderId,
  newMerchantOrderId,
  parseOrderStatus,
  phonepeConfig,
  verifyPhonePeWebhookAuth,
} from './phonepe'
import { gatewayOfOrder, settlePhonePeOrder } from './gateway'

const cfg = { clientId: 'TESTCLIENT', clientSecret: 'shh', clientVersion: '1', sandbox: true }

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

describe('phonepeConfig', () => {
  it('needs id and secret, defaults version to 1 and to production', () => {
    expect(phonepeConfig({})).toBeNull()
    expect(phonepeConfig({ PHONEPE_CLIENT_ID: 'a', PHONEPE_CLIENT_SECRET: 'b' })).toEqual({
      clientId: 'a', clientSecret: 'b', clientVersion: '1', sandbox: false,
    })
    expect(
      phonepeConfig({ PHONEPE_CLIENT_ID: 'a', PHONEPE_CLIENT_SECRET: 'b', PHONEPE_ENV: 'Sandbox' })?.sandbox,
    ).toBe(true)
  })
})

describe('merchant order ids', () => {
  it('fit PhonePe rules and are told apart from Razorpay ids', () => {
    const id = newMerchantOrderId('1a2b3c4d-0000-4000-8000-000000000000')
    expect(id.length).toBeLessThanOrEqual(63)
    expect(id).toMatch(/^[A-Za-z0-9_-]+$/)
    expect(isPhonePeOrderId(id)).toBe(true)
    expect(newMerchantOrderId('1a2b3c4d-x')).not.toBe(newMerchantOrderId('1a2b3c4d-x'))
    expect(gatewayOfOrder(id)).toBe('phonepe')
    expect(gatewayOfOrder('order_ABC123')).toBe('razorpay')
    expect(isPhonePeOrderId('FU_../../x')).toBe(false)
  })
})

describe('PhonePe API calls', () => {
  const fetchMock = vi.fn()
  beforeEach(() => {
    __resetPhonePeTokenCache()
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('gets a token once, then creates a payment with it', async () => {
    const exp = Math.floor(Date.now() / 1000) + 3600
    fetchMock
      .mockResolvedValueOnce(json({ access_token: 'tok1', expires_at: exp, token_type: 'O-Bearer' }))
      .mockResolvedValueOnce(json({ orderId: 'OMO1', state: 'PENDING', redirectUrl: 'https://mercury.phonepe.com/x' }))
      .mockResolvedValueOnce(json({ orderId: 'OMO2', state: 'PENDING', redirectUrl: 'https://mercury.phonepe.com/y' }))

    const pay = await createPhonePePayment(cfg, {
      merchantOrderId: 'FU_abc_1', amountPaise: 94900, redirectUrl: 'https://folloup.in/billing?phonepe_order=FU_abc_1', message: 'Pro',
    })
    expect(pay).toEqual({ orderId: 'OMO1', redirectUrl: 'https://mercury.phonepe.com/x' })
    await createPhonePePayment(cfg, { merchantOrderId: 'FU_abc_2', amountPaise: 100, redirectUrl: 'https://x', message: 'm' })

    expect(fetchMock).toHaveBeenCalledTimes(3) // one token, two payments
    const [tokenUrl, tokenInit] = fetchMock.mock.calls[0]
    expect(tokenUrl).toBe('https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token')
    expect(String(tokenInit.body)).toContain('grant_type=client_credentials')
    const [payUrl, payInit] = fetchMock.mock.calls[1]
    expect(payUrl).toBe('https://api-preprod.phonepe.com/apis/pg-sandbox/checkout/v2/pay')
    expect(payInit.headers.Authorization).toBe('O-Bearer tok1')
    const sent = JSON.parse(payInit.body)
    expect(sent).toMatchObject({
      merchantOrderId: 'FU_abc_1',
      amount: 94900,
      paymentFlow: { type: 'PG_CHECKOUT', merchantUrls: { redirectUrl: 'https://folloup.in/billing?phonepe_order=FU_abc_1' } },
    })
  })

  it('uses production hosts when not sandbox', async () => {
    fetchMock
      .mockResolvedValueOnce(json({ access_token: 't', expires_at: Math.floor(Date.now() / 1000) + 3600 }))
      .mockResolvedValueOnce(json({ state: 'PENDING', amount: 100, paymentDetails: [] }))
    await getPhonePeOrderStatus({ ...cfg, sandbox: false }, 'FU_a_b')
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.phonepe.com/apis/identity-manager/v1/oauth/token')
    expect(fetchMock.mock.calls[1][0]).toBe('https://api.phonepe.com/apis/pg/checkout/v2/order/FU_a_b/status?details=false')
  })

  it('throws when PhonePe refuses', async () => {
    fetchMock.mockResolvedValueOnce(json({ code: 'INVALID_CLIENT' }, 401))
    await expect(getPhonePeOrderStatus(cfg, 'FU_a_b')).rejects.toThrow(/INVALID_CLIENT/)
  })

  it('settles a completed order through fulfil_payment with PhonePe’s amount', async () => {
    fetchMock
      .mockResolvedValueOnce(json({ access_token: 't', expires_at: Math.floor(Date.now() / 1000) + 3600 }))
      .mockResolvedValueOnce(
        json({ state: 'COMPLETED', amount: 94900, paymentDetails: [{ transactionId: 'OM123', state: 'COMPLETED' }] }),
      )
      .mockResolvedValueOnce(json({ state: 'FAILED', amount: 94900, paymentDetails: [{ state: 'FAILED' }] }))
      .mockResolvedValueOnce(json({ state: 'PENDING', amount: 94900, paymentDetails: [] }))
    const rpc = vi.fn().mockResolvedValue({ error: null })
    const admin = { rpc } as never

    expect(await settlePhonePeOrder(admin, cfg, 'FU_a_b')).toBe('paid')
    expect(rpc).toHaveBeenCalledWith('fulfil_payment', { p_order_id: 'FU_a_b', p_payment_id: 'OM123', p_amount_paise: 94900 })
    expect(await settlePhonePeOrder(admin, cfg, 'FU_a_b')).toBe('failed')
    expect(await settlePhonePeOrder(admin, cfg, 'FU_a_b')).toBe('pending')
    expect(rpc).toHaveBeenCalledTimes(1)
  })

  it('surfaces a refused delivery (e.g. amount mismatch)', async () => {
    fetchMock
      .mockResolvedValueOnce(json({ access_token: 't', expires_at: Math.floor(Date.now() / 1000) + 3600 }))
      .mockResolvedValueOnce(json({ state: 'COMPLETED', amount: 100, paymentDetails: [{ transactionId: 'X', state: 'COMPLETED' }] }))
    const admin = { rpc: vi.fn().mockResolvedValue({ error: { message: 'Paid amount 100 does not match' } }) } as never
    await expect(settlePhonePeOrder(admin, cfg, 'FU_a_b')).rejects.toThrow(/does not match/)
  })
})

describe('parseOrderStatus', () => {
  it('treats unknown states as pending and picks the completed attempt', () => {
    expect(parseOrderStatus({ state: 'WEIRD' }).state).toBe('PENDING')
    expect(
      parseOrderStatus({
        state: 'COMPLETED', amount: 5,
        paymentDetails: [{ transactionId: 'a', state: 'FAILED' }, { transactionId: 'b', state: 'COMPLETED' }],
      }),
    ).toEqual({ state: 'COMPLETED', amountPaise: 5, transactionId: 'b' })
  })
})

describe('verifyPhonePeWebhookAuth', () => {
  const hash = createHash('sha256').update('folloup:s3cret').digest('hex')
  it('accepts SHA256(username:password), with or without prefix', () => {
    expect(verifyPhonePeWebhookAuth('folloup', 's3cret', hash)).toBe(true)
    expect(verifyPhonePeWebhookAuth('folloup', 's3cret', `SHA256 ${hash.toUpperCase()}`)).toBe(true)
  })
  it('refuses anything else', () => {
    expect(verifyPhonePeWebhookAuth('folloup', 'wrong', hash)).toBe(false)
    expect(verifyPhonePeWebhookAuth('folloup', 's3cret', null)).toBe(false)
    expect(verifyPhonePeWebhookAuth(undefined, undefined, hash)).toBe(false)
  })
})

import { describe, expect, it } from 'vitest'
import { initialState, nextTurn } from './journey'
import { SIM_SCRIPTS, checkTurn, formatMessage, newChat, runScript, send, stateSummary, tapByTitle, transcript } from './simulator'

describe('local Kaka simulator', () => {
  it('replies exactly as the production journey does', async () => {
    const chat = newChat()
    const turn = await send(chat, { kind: 'text', text: 'Hi' })
    const direct = await nextTurn(initialState(), { kind: 'text', text: 'Hi' }, { now: chat.now })
    expect(turn.messages).toEqual(direct.messages)
    expect(turn.state.step).toBe(direct.state.step)
  })

  it('shows buttons as [ Button ] and taps them by title or number', async () => {
    const chat = newChat()
    await send(chat, { kind: 'text', text: 'Hi' })
    await tapByTitle(chat, 'English')
    const menu = await tapByTitle(chat, '4') // Medical / Pharmacy
    expect(formatMessage(menu.messages[0])).toContain('[ See a demo ] [ See the price ]')
    expect(stateSummary(chat)).toMatchObject({ lang: 'en', business_type: 'medical', step: 'menu' })
    await expect(tapByTitle(chat, 'No such button')).rejects.toThrow(/No button/)
  })

  it('runs all 5 saved scripts and prints the state after every turn', async () => {
    expect(SIM_SCRIPTS.map((s) => s.id)).toEqual(['A', 'B', 'C', 'D', 'E'])
    for (const script of SIM_SCRIPTS) {
      const { chat } = await runScript(script)
      const text = transcript(chat)
      expect(text.match(/\{step=/g)?.length).toBe(chat.turns.length)
    }
  })

  it('flags more than 2 buttons, a repeated message and a generic demo', () => {
    const chat = newChat()
    const base = initialState()
    const earlier = { kind: 'text' as const, body: 'This exact line was already sent once.' }
    chat.turns.push({ input: { kind: 'text', text: 'x' }, label: 'type: x', messages: [earlier], effects: [], before: base, state: base, flags: [] })
    const flags = checkTurn(chat, {
      input: { kind: 'text', text: 'demo' },
      label: 'type: demo',
      messages: [
        earlier,
        { kind: 'buttons', body: 'Pick one', buttons: [1, 2, 3].map((n) => ({ id: `k1:go:${n}`, title: `B${n}` })) },
      ],
      effects: [],
      before: { ...base, step: 'menu' },
      state: { ...base, step: 'demo' },
      flags: [],
    })
    expect(flags).toEqual(expect.arrayContaining(['identical message repeated', 'more than 2 buttons (3)']))
    expect(flags.some((f) => f.startsWith('generic example'))).toBe(true)
  })

  it('passes all 5 saved scripts', async () => {
    for (const script of SIM_SCRIPTS) {
      const { flags } = await runScript(script)
      expect({ script: script.id, flags }).toEqual({ script: script.id, flags: [] })
    }
  })

  it('reports the signup link as sent, without the phone number', async () => {
    const { chat } = await runScript(SIM_SCRIPTS.find((s) => s.id === 'A')!)
    expect(stateSummary(chat).signup_link_sent).toBe('yes')
    expect(transcript(chat)).not.toContain('9876543210')
  })
})

// Local Kaka test chat. Run with `npm run test:kaka`.
//
// Type as the customer and Kaka replies exactly as he would on WhatsApp,
// using the same journey code as production (src/lib/kaka/journey.ts).
// Mock mode: nothing is sent to WhatsApp, no Meta charges, no database.
//
//   npm run test:kaka                 chat with Kaka yourself
//   npm run test:kaka -- --run A      run one of the 5 test scripts (A to E)
//   npm run test:kaka -- --run all    run all 5 and print the transcripts

import * as readline from 'node:readline'
import {
  SIM_SCRIPTS,
  formatMessage,
  formatState,
  newChat,
  runScript,
  send,
  stateSummary,
  tapByTitle,
  tappable,
  transcript,
  type SimChat,
  type SimTurn,
} from '../src/lib/kaka/simulator'

const color = process.stdout.isTTY && !process.env.NO_COLOR
const dim = (s: string) => (color ? `\x1b[2m${s}\x1b[0m` : s)
const red = (s: string) => (color ? `\x1b[31m${s}\x1b[0m` : s)
const green = (s: string) => (color ? `\x1b[32m${s}\x1b[0m` : s)
const bold = (s: string) => (color ? `\x1b[1m${s}\x1b[0m` : s)

const HELP = `
${bold('Kaka test chat')} (mock mode: nothing goes to WhatsApp, no Meta charges)
  Type anything     you write to Kaka as the customer
  #2 or #Start free tap button / list row number 2, or by its title
  /reset            Reset Chat: start again as a brand-new customer
  /state            Show State: step, language, name, shop type, city, plan, consent, signup link
  /run A ... /run E run a saved test script (or /run all)
  /help             show this help
  /quit             leave
`

function printTurn(chat: SimChat, turn: SimTurn): void {
  if (turn.messages.length === 0) console.log(dim('Kaka: (no reply)'))
  for (const m of turn.messages) console.log(`${bold('Kaka:')} ${formatMessage(m).replace(/\n/g, '\n      ')}\n`)
  const options = tappable(chat)
  if (options.length) console.log(dim(`tap: ${options.map((o, i) => `#${i + 1} ${o.title}`).join('  ·  ')}`))
  console.log(dim(`{${formatState(stateSummary(chat))}}`))
  if (turn.flags.length) console.log(red(`FAIL: ${turn.flags.join('; ')}`))
}

async function runScripts(which: string): Promise<number> {
  const list = which.toLowerCase() === 'all' ? SIM_SCRIPTS : SIM_SCRIPTS.filter((s) => s.id.toLowerCase() === which.toLowerCase())
  if (list.length === 0) {
    console.log(`No script "${which}". Scripts: ${SIM_SCRIPTS.map((s) => s.id).join(', ')}, all`)
    return 1
  }
  let failed = 0
  for (const script of list) {
    const { chat, flags } = await runScript(script)
    console.log(bold(`\n=== Script ${script.id}: ${script.title} ===`))
    if (script.note) console.log(dim(script.note))
    console.log('')
    console.log(transcript(chat))
    if (flags.length) {
      failed++
      console.log(red(`RESULT ${script.id}: FAIL`))
      for (const f of flags) console.log(red(`  - ${f}`))
    } else {
      console.log(green(`RESULT ${script.id}: PASS`))
    }
  }
  if (list.length > 1) console.log(bold(`\n${list.length - failed} of ${list.length} scripts passed.`))
  return failed ? 1 : 0
}

async function interactive(): Promise<void> {
  let chat = newChat()
  console.log(HELP)
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: 'You: ' })
  rl.prompt()
  for await (const raw of rl) {
    const line = raw.trim()
    try {
      if (!line) {
        // nothing typed
      } else if (line === '/quit' || line === '/exit') {
        break
      } else if (line === '/help') {
        console.log(HELP)
      } else if (line === '/reset') {
        chat = newChat()
        console.log(green('Chat reset. You are a brand-new customer now; say Hi.'))
      } else if (line === '/state') {
        for (const [k, v] of Object.entries(stateSummary(chat))) console.log(`  ${k.padEnd(17)} ${v}`)
      } else if (line.startsWith('/run')) {
        await runScripts(line.split(/\s+/)[1] ?? 'all')
      } else if (line.startsWith('#')) {
        printTurn(chat, await tapByTitle(chat, line.slice(1).trim()))
      } else {
        printTurn(chat, await send(chat, { kind: 'text', text: line }))
      }
    } catch (err) {
      console.log(red(err instanceof Error ? err.message : String(err)))
    }
    rl.prompt()
  }
  rl.close()
}

const args = process.argv.slice(2)
const runAt = args.indexOf('--run')
if (runAt >= 0) {
  process.exitCode = await runScripts(args[runAt + 1] ?? 'all')
} else {
  await interactive()
}

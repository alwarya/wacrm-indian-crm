// Launcher for the local Kaka test chat: `npm run test:kaka`.
// Loads the TypeScript CLI with the app's "@/..." import paths, so the
// chat runs Kaka's real production code. Nothing is sent to WhatsApp.
import { createJiti } from 'jiti'
import { fileURLToPath } from 'node:url'

const src = fileURLToPath(new URL('../src', import.meta.url))
const jiti = createJiti(import.meta.url, { alias: { '@': src } })
await jiti.import('./kaka-sim.ts')

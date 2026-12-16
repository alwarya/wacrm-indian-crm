'use client'

import { useSyncExternalStore } from 'react'

// The current time, rounded to the minute, or null during server rendering
// so the greeting and date never cause a hydration mismatch.
const MINUTE = 60_000

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, MINUTE)
  return () => window.clearInterval(id)
}

const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE
const getServerSnapshot = () => null

export function useIstNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

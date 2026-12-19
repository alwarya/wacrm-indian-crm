import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Set up your shop',
  robots: { index: false, follow: false, nocache: true },
}

/** Full-screen, phone-first layout: no dashboard sidebar while setting up. */
export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}

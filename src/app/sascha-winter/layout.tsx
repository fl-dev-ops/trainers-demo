import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Sascha's AI Twin · Demo · TrainerTwin",
  description: 'Ask the AI twin of Sascha Winter, executive communication coach and founder of TIPPS, about presenting, public speaking and leading with confidence.',
  robots: { index: false, follow: false },
}

export default function SaschaWinterLayout({ children }: { children: ReactNode }) {
  return children
}

import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Nandy's coaching method · Demo · TrainerTwin",
  description: 'How an AI twin of Nandy Mañón, English communication coach in Mexico, learns her coaching method.',
  robots: { index: false, follow: false },
}

export default function NandyManonLayout({ children }: { children: ReactNode }) {
  return children
}

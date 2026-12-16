import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Erica's coaching method · Demo · TrainerTwin",
  description: 'How an AI twin of Erica Scarlett, public speaking coach in Namibia, learns her coaching method.',
  robots: { index: false, follow: false },
}

export default function EricaScarlettLayout({ children }: { children: ReactNode }) {
  return children
}

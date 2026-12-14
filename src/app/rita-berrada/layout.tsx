import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Rita's coaching method · Demo · TrainerTwin",
  description: 'How an AI twin of Rita Berrada, public speaking coach in Casablanca, learns her approach to speaking with confidence.',
  robots: { index: false, follow: false },
}

export default function RitaBerradaLayout({ children }: { children: ReactNode }) {
  return children
}

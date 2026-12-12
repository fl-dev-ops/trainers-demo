import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Neil's coaching method · Demo · TrainerTwin",
  description: 'How an AI twin of Neil Ruiters, communication coach and founder of The Vocalite, learns his Inside-Out approach to communication.',
  robots: { index: false, follow: false },
}

export default function NeilRuitersLayout({ children }: { children: ReactNode }) {
  return children
}

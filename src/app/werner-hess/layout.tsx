import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Werner's coaching method · Demo · TrainerTwin",
  description: 'How an AI twin of Werner Hess, sales growth strategist and author of The Science of Selling, learns his sales method.',
  robots: { index: false, follow: false },
}

export default function WernerHessLayout({ children }: { children: ReactNode }) {
  return children
}

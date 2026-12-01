import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Daniele Ponzo · English for IT professionals · Demo · TrainerTwin",
  description: "English for IT professionals: see how Daniele Ponzo's method is learned, practise with Johnny, his AI practice assistant, and try a role play under pressure.",
  robots: { index: false, follow: false },
}

export default function DanielePonzoLayout({ children }: { children: ReactNode }) {
  return children
}

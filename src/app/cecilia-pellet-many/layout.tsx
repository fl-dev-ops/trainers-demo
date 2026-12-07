import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Cécilia's AI Twin · Demo · TrainerTwin",
  description: 'Ask the AI twin of Cécilia Pellet-Many, founder of Hackcent in Geneva, about speaking English at work, accent and pronunciation, pitches, presentations and job interviews in English.',
  robots: { index: false, follow: false },
}

export default function CeciliaPelletManyLayout({ children }: { children: ReactNode }) {
  return children
}

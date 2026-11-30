import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Yann's AI Twin · Demo · TrainerTwin",
  description: 'Ask the AI twin of Yann Thepaut, automotive consultant and trainer, about dealer performance, customer experience and coaching sales and service teams.',
  robots: { index: false, follow: false },
}

export default function YannThepautLayout({ children }: { children: ReactNode }) {
  return children
}

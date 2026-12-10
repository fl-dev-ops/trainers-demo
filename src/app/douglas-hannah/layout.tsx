import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Douglas's AI Twin · Demo · TrainerTwin",
  description: 'Ask the AI twin of Douglas Hannah, associate professor at Gies College of Business, about his MBA entrepreneurship course: venture ideas, customer discovery, business models, pricing, teams and fundraising.',
  robots: { index: false, follow: false },
}

export default function DouglasHannahLayout({ children }: { children: ReactNode }) {
  return children
}

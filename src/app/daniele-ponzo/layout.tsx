import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "How Daniele's twin learns · TrainerTwin",
  robots: { index: false, follow: false },
}

export default function DanieleLayout({ children }: { children: ReactNode }) {
  return children
}

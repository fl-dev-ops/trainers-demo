import { notFound } from 'next/navigation'
import * as data from '@/data.js'
import { ROLEPLAYS } from '@/lib/roleplays'
import RoleplayRoom from '@/live/RoleplayRoom'

export const metadata = { robots: { index: false, follow: false } }

type Coach = { id: string; firstName: string; name: string }

export default async function RoleplayPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const r = ROLEPLAYS[key]
  if (!r?.studio) notFound()
  const coach = (Object.values(data) as unknown[]).find(
    (c): c is Coach => typeof c === 'object' && c !== null && (c as Coach).id === r.trainer && typeof (c as Coach).firstName === 'string',
  )
  return <RoleplayRoom roleplayKey={key} home={`/${r.trainer}`} coachName={coach?.firstName ?? null} title={r.title ?? 'Role play'} />
}

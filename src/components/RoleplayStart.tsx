import Link from 'next/link'
import { roleplayTarget } from '@/lib/roleplays'

/** "Start the role play" button: runs the Studio call on this site once the role play has a Studio slug
 *  (src/lib/roleplays.ts), otherwise it still opens the old role-play app in a new tab. */
export default function RoleplayStart({ slug, meta = 'Opens the role-play app' }: { slug: string; meta?: string }) {
  const t = roleplayTarget(slug)
  if (t.inSite) {
    return (
      <>
        <Link href={t.href} className="btn btn--strong card-link">Start the role play</Link>
        <span className="meta">{meta.replace('opens the role-play app', 'voice role play').replace('Opens the role-play app', 'Voice role play')}</span>
      </>
    )
  }
  return (
    <>
      <a href={t.href} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
      <span className="meta">{meta}</span>
    </>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { RITA_BERRADA } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { Sparkle } from '@/components/Icons.jsx'

// Methodology live; the twin (English, from her French material) and the role play are still being set up.

/* Rita's role play in the Studio (scenario "Your turn in the weekly meeting", built with Copilot on 16 Dec 2026).
   Third person. Built on her posts: the client who masters her subject but doesn't dare speak (8 Jul 2025),
   avoidance in meetings (19 Sep 2025), "hchouma" (12 May 2026) and her rule of 3 structure (12 Aug 2025). */
const ROLE_PLAY = {
  href: 'https://dash.trainertwin.com/roleplay/latencytest-your-turn-weekly-meeting',
  title: 'Your turn in the weekly meeting',
  coachee: { role: 'Manager', text: 'A manager who knows the subject well but usually stays quiet in meetings, with an idea to share when the director goes round the table.', practises: ['Taking the floor', 'Structure in 2 or 3 points', 'Handling a difficult question'] },
  persona: { role: 'Director', name: 'Claire Martin', photo: '/media/rita-roleplay-claire-v2.jpg', behaviour: ['Direct', 'Busy'], speaking: ['Professional', 'Short questions'], text: 'Director who chairs the weekly team meeting in Casablanca. Busy, direct and fair; she respects people who are clear and gets impatient with vague answers.' },
}

export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={RITA_BERRADA.face} alt={RITA_BERRADA.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {RITA_BERRADA.name} · Demo</span>
          <h1>How {RITA_BERRADA.firstName}’s AI twin learns</h1>
          <p>See how an AI twin learns {RITA_BERRADA.firstName}’s way of helping people speak up with confidence, from her posts and videos. Her material is in French; the twin answers in English.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill">LinkedIn</span>
            <span className="srcpill">Video</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/rita-berrada-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {RITA_BERRADA.firstName}’s LinkedIn posts and videos, layer by layer.</p>
              <div className="row">
                <Link href="/rita-berrada/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={RITA_BERRADA} livePath="/rita-berrada/live" plain notes={[{ label: 'QnA', aria: 'Ask Rita’s twin a question', query: { mode: 'ama' } }, { label: 'Role play review', aria: 'Review your role play session with Rita’s twin', query: { mode: 'review' } }]} />
            <div className="path-b">
              <h2>Ask {RITA_BERRADA.firstName}’s twin live</h2>
              <p>Ask {RITA_BERRADA.firstName}’s twin about stage fright, preparing a talk, job interviews or speaking up in meetings, or review your role play session with it.</p>
              <div className="row">
                <Link href="/rita-berrada/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{RITA_BERRADA.room.kind}</span>
              </div>
            </div>
          </article>
          <article className="path path--wide">
            <RoleplayPair coachee={ROLE_PLAY.coachee} persona={ROLE_PLAY.persona} />
            <div className="path-b">
              <h2>{ROLE_PLAY.title}</h2>
              <div className="row">
                <a href={ROLE_PLAY.href} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
                <span className="meta">Opens the role-play app</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={RITA_BERRADA} heading="Your content" />
        <CommercialOffer minutes="100+" />
      </div>
    </section>
  )
}

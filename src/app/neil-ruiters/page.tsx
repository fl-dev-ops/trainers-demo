import Image from 'next/image'
import Link from 'next/link'
import { NEIL_RUITERS } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { Sparkle } from '@/components/Icons.jsx'

// Methodology, live twin (QnA, Role play review) and the role play.

/* Neil's role play in the Studio ("Feedback to someone who used to be your peer", built with Copilot on 16 Dec 2026).
   Third person. Built on his posts about newly promoted supervisors (observation not judgement, one genuine question,
   check understanding, clear agreement). C.O.N.N.E.C.T. is his sales framework, so it is not used here. */
const ROLE_PLAY = {
  href: 'https://dash.trainertwin.com/roleplay/latencytest-feedback-former-peer',
  title: 'Feedback to someone who used to be your peer',
  coachee: { role: 'Supervisor', text: 'A shift supervisor, promoted from the team two months ago, who has to give feedback to a colleague of eighteen years about a weekly report that keeps arriving late.', practises: ['Observation, not judgement', 'One genuine question', 'Clear agreement'] },
  persona: { role: 'Stock controller', name: 'Johan van Wyk', photo: '/media/neil-roleplay-johan.jpg', behaviour: ['Proud', 'Guarded'], speaking: ['Polite', 'Short answers'], text: 'Senior stock controller at a distribution centre in Cape Town, 54, eighteen years at the company. Respected by the team, polite but guarded with the new, much younger supervisor.' },
}
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={NEIL_RUITERS.face} alt={NEIL_RUITERS.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {NEIL_RUITERS.name} · Demo</span>
          <h1>How {NEIL_RUITERS.firstName}’s AI twin learns</h1>
          <p>See how an AI twin learns {NEIL_RUITERS.firstName}’s Inside-Out approach to communication from his posts, videos and website, then ask it about the conversations that matter to you.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill">LinkedIn</span>
            <span className="srcpill">Video</span>
            <span className="srcpill">Website</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/neil-ruiters-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {NEIL_RUITERS.firstName}’s posts, coaching videos and The Vocalite’s website, layer by layer.</p>
              <div className="row">
                <Link href="/neil-ruiters/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={NEIL_RUITERS} livePath="/neil-ruiters/live" plain notes={[{ label: 'QnA', aria: 'Ask Neil’s twin a question', query: { mode: 'ama' } }, { label: 'Role play review', aria: 'Review your role play session with Neil’s twin', query: { mode: 'review' } }]} />
            <div className="path-b">
              <h2>Ask {NEIL_RUITERS.firstName}’s twin live</h2>
              <p>Ask {NEIL_RUITERS.firstName}’s twin a question, or review your role play session with it.</p>
              <div className="row">
                <Link href="/neil-ruiters/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{NEIL_RUITERS.room.kind}</span>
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
        <TrustFooter twin={NEIL_RUITERS} heading="Your content" />
        <CommercialOffer minutes="100+" />
      </div>
    </section>
  )
}

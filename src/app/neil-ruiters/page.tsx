import Image from 'next/image'
import Link from 'next/link'
import { NEIL_RUITERS } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { TwinNotebook } from '@/components/ProfileCards.jsx'
import { Sparkle } from '@/components/Icons.jsx'

// Methodology, live twin (QnA, Role play review) and a role play that is still being built.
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
          <article className="path path--wide path--soon" aria-disabled="true">
            <div className="peek soon-peek" aria-hidden="true">
              <span className="peek-k">Role play</span>
              <span className="soon-tag">Coming soon</span>
            </div>
            <div className="path-b">
              <h2>Practise a difficult conversation with your team</h2>
              <p>A role play built on {NEIL_RUITERS.firstName}’s method is on the way: a supervisor gives feedback to a team member and finds the real need before offering a solution.</p>
              <div className="row">
                <span className="btn btn--ghost" aria-disabled="true">Coming soon</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={NEIL_RUITERS} heading="Your content" />
        <CommercialOffer />
      </div>
    </section>
  )
}

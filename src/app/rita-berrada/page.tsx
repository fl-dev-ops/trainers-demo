import Image from 'next/image'
import Link from 'next/link'
import { RITA_BERRADA } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import { TwinNotebook } from '@/components/ProfileCards.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { Sparkle } from '@/components/Icons.jsx'

// Methodology live; the twin (English, from her French material) and the role play are still being set up.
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
          <article className="path path--wide path--soon" aria-disabled="true">
            <div className="peek soon-peek" aria-hidden="true">
              <span className="peek-k">Role play</span>
              <span className="soon-tag">Coming soon</span>
            </div>
            <div className="path-b">
              <h2>Practise speaking up with an AI counterpart</h2>
              <p>A role play built on {RITA_BERRADA.firstName}’s method is on the way, so learners can practise the moment they find hardest and get feedback in her style.</p>
              <div className="row">
                <span className="btn btn--ghost" aria-disabled="true">Coming soon</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={RITA_BERRADA} heading="Your content" />
        <CommercialOffer />
      </div>
    </section>
  )
}

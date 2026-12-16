import Image from 'next/image'
import Link from 'next/link'
import { ERICA_SCARLETT } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

// Same setup as Nandy's page (16 Dec 2026, Lalith): her public material is 11 LinkedIn posts, so there is no live twin.
// Methodology, a card showing her twin inside the chat apps her learners already use (mock image), and a role play.
// The role play is built in the Studio; until its link arrives the card shows Coming soon.
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={ERICA_SCARLETT.face} alt={ERICA_SCARLETT.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {ERICA_SCARLETT.name} · Demo</span>
          <h1>Meet {ERICA_SCARLETT.firstName}’s AI Twin</h1>
          <p>An AI twin of {ERICA_SCARLETT.firstName}, public speaking and communication coach, that helps her learners speak with confidence between sessions, right where they already chat.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/erica-scarlett-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {ERICA_SCARLETT.firstName}’s own words, layer by layer.</p>
              <div className="row">
                <Link href="/erica-scarlett/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/erica-scarlett-channels.jpg" alt="" />
            </div>
            <div className="path-b">
              <h2>Your twin, where your learners already are</h2>
              <p>Learners message {ERICA_SCARLETT.firstName}’s twin on WhatsApp, Slack, Microsoft Teams or her learning platform, and get her answer in text or as a voice note, between sessions.</p>
            </div>
          </article>
          <article className="path path--wide path--soon" aria-disabled="true">
            <div className="peek soon-peek" aria-hidden="true">
              <span className="peek-k">Role play</span>
              <span className="soon-tag">Coming soon</span>
            </div>
            <div className="path-b">
              <h2>Present your proposal to the executive committee</h2>
              <p>A role play built on {ERICA_SCARLETT.firstName}’s method is on the way: a manager presents a proposal to a busy chief executive and stays calm, clear and present when she pushes back.</p>
              <div className="row">
                <span className="btn btn--ghost" aria-disabled="true">Coming soon</span>
              </div>
            </div>
          </article>
        </div>

        <TrustFooter twin={ERICA_SCARLETT} heading="Your content" />
        <CommercialOffer />
      </div>
    </section>
  )
}

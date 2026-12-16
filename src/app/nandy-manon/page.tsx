import Image from 'next/image'
import Link from 'next/link'
import { NANDY_MANON } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

// Methodology, plus a card showing her twin inside the chat apps her learners already use (WhatsApp, Slack, Teams, her platform).
// The channels image is a mock (no live twin for Nandy yet), styled like Aishwarya's Slack card.
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={NANDY_MANON.face} alt={NANDY_MANON.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {NANDY_MANON.name} · Demo</span>
          <h1>Meet {NANDY_MANON.firstName}’s AI Twin</h1>
          <p>An AI twin of {NANDY_MANON.firstName}, English communication coach, that helps her learners speak with confidence between sessions, right where they already chat.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/nandy-manon-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {NANDY_MANON.firstName}’s own words, layer by layer.</p>
              <div className="row">
                <Link href="/nandy-manon/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/nandy-manon-channels.jpg" alt="" />
            </div>
            <div className="path-b">
              <h2>Your twin, where your learners already are</h2>
              <p>Learners message {NANDY_MANON.firstName}’s twin on WhatsApp, Slack, Microsoft Teams or her learning platform, and get her answer in text or as a voice note, between sessions.</p>
            </div>
          </article>
        </div>

        <TrustFooter twin={NANDY_MANON} />
        <CommercialOffer minutes="100+" />
      </div>
    </section>
  )
}

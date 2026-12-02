import Image from 'next/image'
import Link from 'next/link'
import { SASCHA_WINTER } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import OfferSteps from '@/components/OfferSteps.jsx'
import { TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

/* Sascha Winter (TIPPS, Dubai). Methodology card and role play to come (Lalith, 2 Dec 2026: methodology waits for the new page changes). */
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={SASCHA_WINTER.face} alt={SASCHA_WINTER.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {SASCHA_WINTER.name} · Demo</span>
          <h1>Meet {SASCHA_WINTER.firstName}’s AI Twin</h1>
          <p>Ask {SASCHA_WINTER.firstName}’s AI twin about presenting, public speaking and leading with confidence, the way he teaches it in TIPPS.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
            <span className="srcpill">Videos</span>
            <span className="srcpill">Website</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <TwinNotebook trainer={{ ...SASCHA_WINTER, portrait: SASCHA_WINTER.face }} livePath="/sascha-winter/live" plain notes={[{ label: 'Text', query: { mode: 'text' } }, { label: 'Voice', query: { mode: 'voice' } }, { label: 'Video', query: {} }]} />
            <div className="path-b">
              <h2>Ask {SASCHA_WINTER.firstName}’s twin live</h2>
              <p>Choose how to talk with {SASCHA_WINTER.firstName}’s twin: text, voice or video.</p>
              <div className="row">
                <Link href="/sascha-winter/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{SASCHA_WINTER.room.kind}</span>
              </div>
            </div>
          </article>
        </div>
        <OfferSteps />
        <TrustFooter twin={SASCHA_WINTER} />
      </div>
    </section>
  )
}

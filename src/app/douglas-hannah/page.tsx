import Image from 'next/image'
import Link from 'next/link'
import { DOUGLAS_HANNAH } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

/* Douglas Hannah (Gies College of Business). A course twin like Prathosh: trained on his 66 MBA 553 lectures. Methodology page from his Interview Best Practice lecture (14 Dec 2026); role play to come. */
/* Course post-its (Lalith, 11 Dec 2026), as on Prathosh's page: the course line goes in as the learner's first
   message and the twin greets with the course (starter_reply in agents.json). */
const COURSES = [
  'Ask me about Entrepreneurship I: Laying the Foundation',
  'Ask me about Entrepreneurship II: Preparing for Launch',
]

export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={DOUGLAS_HANNAH.face} alt={DOUGLAS_HANNAH.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {DOUGLAS_HANNAH.name} · Demo</span>
          <h1>Meet {DOUGLAS_HANNAH.firstName}’s AI Twin</h1>
          <p>Ask {DOUGLAS_HANNAH.firstName}’s AI twin about his MBA entrepreneurship course: finding and testing a venture idea, customer discovery, business models, pricing, building a team and raising money.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill">Course lectures</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
            <span className="srcpill">Talks</span>
            <span className="srcpill">PDFs</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/douglas-hannah-pyramid.jpg" alt="" />
              <span className="peek-k">Teaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your teaching method, which the twin learns from</h2>
              <p>See how the twin was built from {DOUGLAS_HANNAH.firstName}’s MBA lectures, layer by layer.</p>
              <div className="row">
                <Link href="/douglas-hannah/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={{ ...DOUGLAS_HANNAH, portrait: DOUGLAS_HANNAH.face }} livePath="/douglas-hannah/live" questions={COURSES} />
            <div className="path-b">
              <h2>Ask {DOUGLAS_HANNAH.firstName}’s twin live</h2>
              <p>Pick a post-it to start with one of his courses, or ask him anything.</p>
              <div className="row">
                <Link href="/douglas-hannah/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{DOUGLAS_HANNAH.room.kind}</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={DOUGLAS_HANNAH} />
        <CommercialOffer />
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { ERICA_SCARLETT } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { RoleplayPair } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

// Same setup as Nandy's page (16 Dec 2026, Lalith): her public material is 11 LinkedIn posts, so there is no live twin.
// Methodology, a card showing her twin inside the chat apps her learners already use (mock image), and a role play.

/* Erica's role play in the Studio ("Present your proposal to the executive committee", built with Copilot on 16 Dec 2026).
   Third person. Built on her posts: "The difference between fear and confidence is practice." (14 Jul 2026). */
const ROLE_PLAY = {
  href: 'https://dash.trainertwin.com/roleplay/latencytest-proposal-executive-committee',
  title: 'Present your proposal to the executive committee',
  coachee: { role: 'Manager', text: 'A manager in Windhoek who knows the work well and has two minutes at the executive committee to get a proposal approved.', practises: ['Opening with the point', 'Staying calm when interrupted', 'Ending with a clear ask'] },
  persona: { role: 'Chief Executive', name: 'Helena', photo: '/media/erica-roleplay-helena.jpg', behaviour: ['Calm', 'Busy'], speaking: ['Professional', 'Short questions'], text: 'Chief Executive who chairs the executive committee in Windhoek. Busy, calm and fair; she respects people who are composed and get to the point.' },
}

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

        <TrustFooter twin={ERICA_SCARLETT} heading="Your content" />
        <CommercialOffer minutes="100+" />
      </div>
    </section>
  )
}

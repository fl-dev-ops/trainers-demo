import Image from 'next/image'
import Link from 'next/link'
import { WERNER_HESS } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { Sparkle } from '@/components/Icons.jsx'

const DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/* Werner's role play on the role-play dashboard (persona Neil Fraser, scenario "The first meeting with a production director").
   Third person. Built on the worked example in The Science of Selling, chapter 4 (Relationship Centered Selling). */
const ROLE_PLAY = {
  slug: 'the-first-meeting-with-a-production-director',
  title: 'The first meeting with a production director',
  coachee: { role: 'Account manager', text: 'An account manager at an engineering firm that improves production output, in a first meeting with the production director of a cable manufacturer.', practises: ['Exploring needs, not pitching', 'Projecting the value'] },
  persona: { role: 'Production director', name: 'Neil Fraser', photo: '/media/werner-roleplay-neil.jpg', behaviour: ['Skeptical & Reserved'], speaking: ['Professional', 'Short answers'], text: 'Production director at a cable manufacturer in Johannesburg. Busy, practical and wary of consultants, and quick to push back when the questions feel like an interrogation.' },
}

// Methodology, live twin (Text, Voice, Video) and role play.
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={WERNER_HESS.face} alt={WERNER_HESS.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {WERNER_HESS.name} · Demo</span>
          <h1>How {WERNER_HESS.firstName}’s AI twin learns</h1>
          <p>See how an AI twin learns {WERNER_HESS.firstName}’s Relationship Centered Selling from his books, then practise it in a role play: explore the customer’s needs before you offer anything.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill">Books</span>
            <span className="srcpill">Papers</span>
            <span className="srcpill">Website</span>
            <span className="srcpill">Playbooks</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/werner-hess-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {WERNER_HESS.firstName}’s books The Science of Selling and The A-Z of Sales Success, and his Carpedia papers, layer by layer.</p>
              <div className="row">
                <Link href="/werner-hess/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={WERNER_HESS} livePath="/werner-hess/live" plain notes={[{ label: 'QnA', aria: 'Ask Werner’s twin a question', query: { mode: 'ama' } }, { label: 'Role play review', aria: 'Review your role play session with Werner’s twin', query: { mode: 'review' } }]} />
            <div className="path-b">
              <h2>Ask {WERNER_HESS.firstName}’s twin live</h2>
              <p>Ask {WERNER_HESS.firstName}’s twin a question, or review your role play session with it.</p>
              <div className="row">
                <Link href="/werner-hess/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{WERNER_HESS.room.kind}</span>
              </div>
            </div>
          </article>
          <article className="path path--wide">
            <RoleplayPair coachee={ROLE_PLAY.coachee} persona={ROLE_PLAY.persona} label="Your client" />
            <div className="path-b">
              <h2>{ROLE_PLAY.title}</h2>
              <div className="row">
                <a href={DASH + ROLE_PLAY.slug} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
                <span className="meta">Opens the role-play app</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={WERNER_HESS} heading="Your content" />
        <CommercialOffer />
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { YANN_THEPAUT } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import OfferSteps from '@/components/OfferSteps.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

const DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/* Yann's role play on the role-play dashboard (persona Mark Hughes, scenario "The car that isn't ready"). Third person.
   Built on his customer-experience and NPS/CSI work in dealer service departments. */
const ROLE_PLAY = {
  slug: 'the-car-that-isn-t-ready',
  title: 'The car that isn’t ready',
  coachee: { role: 'Service advisor', text: 'A service advisor at a premium car dealership in Dubai, telling a customer that his car won’t be ready at the time he was promised.', practises: ['Owning the problem', 'Saving the customer experience'] },
  persona: { role: 'Customer', name: 'Mark Hughes', photo: '/media/yann-roleplay-mark.jpg', behaviour: ['Direct & Impatient'], speaking: ['Professional', 'Short answers'], text: 'Regional sales director at a logistics company in Dubai, originally from Manchester. Busy, organised, and expects a premium brand to keep its promises.' },
}

export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={YANN_THEPAUT.face} alt={YANN_THEPAUT.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {YANN_THEPAUT.name} · Demo</span>
          <h1>Meet {YANN_THEPAUT.firstName}’s AI Twin</h1>
          <p>Ask {YANN_THEPAUT.firstName}’s AI twin about dealer performance, customer experience and NPS, and coaching sales and service teams. Then practise a service conversation in a role play.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
            <span className="srcpill">Website</span>
            <span className="srcpill">Interviews</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/yann-thepaut-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {YANN_THEPAUT.firstName}’s posts, profile and company website, layer by layer.</p>
              <div className="row">
                <Link href="/yann-thepaut/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={{ ...YANN_THEPAUT, portrait: YANN_THEPAUT.face }} livePath="/yann-thepaut/live" plain notes={[{ label: 'QnA', aria: 'Ask Yann’s twin a question', query: { mode: 'ama' } }, { label: 'Role play review', aria: 'Review your role play session with Yann’s twin', query: { mode: 'review' } }]} />
            <div className="path-b">
              <h2>Ask {YANN_THEPAUT.firstName}’s twin live</h2>
              <p>Ask {YANN_THEPAUT.firstName}’s twin a question, or review your role play session with it.</p>
              <div className="row">
                <Link href="/yann-thepaut/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{YANN_THEPAUT.room.kind}</span>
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
        <OfferSteps />
        <TrustFooter twin={YANN_THEPAUT} />
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { CECILIA_PELLET_MANY } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import OfferSteps from '@/components/OfferSteps.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

const DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/* Role play (7 Dec 2026): the end of a job interview in Geneva, when HR switches to English. Built on Cécilia's own posts (how to answer "Do you speak English well?", one-word answers, the right to make mistakes). Third person. */
const ROLE_PLAY = {
  slug: 'do-you-speak-english-well',
  title: 'Do you speak English well?',
  coachee: { role: 'Job candidate', text: 'A French-speaking professional at the end of a job interview in Geneva, when the HR manager suddenly switches to English.', practises: ['Say what you can do', 'Full answers', 'Keep going after a mistake'] },
  persona: { role: 'HR manager', name: 'Rachel Turner', photo: '/media/cecilia-roleplay-rachel.jpg', behaviour: ['Warm but Cautious'], speaking: ['Neutral', 'Short answers'], text: 'HR manager of an international company in Geneva. Friendly, speaks clear British English, and wants to know if the candidate can really work in English.' },
}

/* Cécilia Pellet-Many (Hackcent, Geneva). Same setup as Yann and Sascha: methodology, QnA and Role play review post-its, one role play, offer. */
export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src={CECILIA_PELLET_MANY.face} alt={CECILIA_PELLET_MANY.name} fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />AI twin of {CECILIA_PELLET_MANY.name} · Demo</span>
          <h1>Meet {CECILIA_PELLET_MANY.firstName}’s AI Twin</h1>
          <p>Ask {CECILIA_PELLET_MANY.firstName}’s AI twin about speaking English at work, your accent, and your next pitch, presentation or job interview, the way she teaches it at Hackcent.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
            <span className="srcpill">Videos</span>
            <span className="srcpill">Website</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/cecilia-pellet-many-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {CECILIA_PELLET_MANY.firstName}’s coaching, layer by layer.</p>
              <div className="row">
                <Link href="/cecilia-pellet-many/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={{ ...CECILIA_PELLET_MANY, portrait: CECILIA_PELLET_MANY.face }} livePath="/cecilia-pellet-many/live" plain notes={[{ label: 'QnA', aria: 'Ask Cécilia’s twin a question', query: { mode: 'ama' } }, { label: 'Role play review', aria: 'Review your role play session with Cécilia’s twin', query: { mode: 'review' } }]} />
            <div className="path-b">
              <h2>Ask {CECILIA_PELLET_MANY.firstName}’s twin live</h2>
              <p>Ask {CECILIA_PELLET_MANY.firstName}’s twin a question, or review your role play session with it.</p>
              <div className="row">
                <Link href="/cecilia-pellet-many/live" className="btn btn--strong card-link">Start asking</Link>
                <span className="meta">{CECILIA_PELLET_MANY.room.kind}</span>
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
        <TrustFooter twin={CECILIA_PELLET_MANY} />
        <OfferSteps />
      </div>
    </section>
  )
}

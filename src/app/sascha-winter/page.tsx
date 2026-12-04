import Image from 'next/image'
import Link from 'next/link'
import { SASCHA_WINTER } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import OfferSteps from '@/components/OfferSteps.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

const DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/* Role play: a hotel GM's live radio interview after a viral complaint, built on Sascha's crisis and media rules. Third person. */
const ROLE_PLAY = {
  slug: 'the-live-radio-interview',
  title: 'The live radio interview',
  coachee: { role: 'Hotel General Manager', text: 'The General Manager of a five-star hotel in Dubai, live on the radio the morning after a guest’s complaint video went viral.', practises: ['Facts, not guesses', 'Bridging to your message', 'No “off the record”'] },
  persona: { role: 'Radio journalist', name: 'Claire Dawson', photo: '/media/sascha-roleplay-claire.jpg', behaviour: ['Direct & Challenging'], speaking: ['Formal', 'Short questions'], text: 'Business journalist on a live Dubai morning show, originally from London. Fair, well prepared, and doesn’t accept “no comment”.' },
}

/* Role play 2 (4 Dec 2026): a client conversation in the GCC, built on Sascha's post "In the GCC, trust comes before the deck". Third person. */
const ROLE_PLAY_2 = {
  slug: 'the-boutique-client',
  title: 'The boutique client',
  coachee: { role: 'Boutique associate', text: 'A sales associate at a Swiss watch boutique in Dubai Mall, welcoming an Emirati client who has stopped at a watch priced at AED 48,000.', practises: ['Relationship first', 'Respect the decision-maker', 'Read the “inshallah”'] },
  persona: { role: 'Customer', name: 'Khalid Al Mansoori', photo: '/media/sascha-roleplay-khalid.jpg', behaviour: ['Warm but Cautious', 'Skeptical & Reserved'], speaking: ['Formal', 'Short answers'], text: 'Senior executive in Dubai who already owns two luxury watches. Polite, unhurried and warm once trust is built. He will not decide on a first visit.' },
}

/* Sascha Winter (TIPPS, Dubai). Methodology card added 4 Dec 2026: the page leaves out About you, Read 1 and 2 and Follow 1 and 2 (new standard). */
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
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/sascha-winter-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the twin learns from</h2>
              <p>See how the twin was built from {SASCHA_WINTER.firstName}’s coaching, layer by layer.</p>
              <div className="row">
                <Link href="/sascha-winter/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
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
          <article className="path path--wide">
            <RoleplayPair coachee={ROLE_PLAY_2.coachee} persona={ROLE_PLAY_2.persona} label="Your client" />
            <div className="path-b">
              <h2>{ROLE_PLAY_2.title}</h2>
              <div className="row">
                <a href={DASH + ROLE_PLAY_2.slug} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
                <span className="meta">Opens the role-play app</span>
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

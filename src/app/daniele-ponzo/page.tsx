import Image from 'next/image'
import Link from 'next/link'
import { JOHNNY_DANIELE } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

const DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/* Daniele's role play, built exactly to his own H.A.C.K. spec (Scenario 7, Communication Under Pressure).
   No offer/pricing section on this page: pricing is already agreed with Daniele (Lalith, 1 Dec 2026). */
const ROLE_PLAY = {
  slug: 'communication-under-pressure',
  title: 'Communication under pressure',
  coachee: { role: 'IT professional', text: 'An engineer giving an urgent update on a production incident: customer payments are failing, and the facts keep changing.', practises: ['Facts vs assumptions', 'No unsupported promises'] },
  persona: { role: 'Incident Manager', name: 'Incident Manager', photo: '/media/daniele-roleplay-incident.jpg', behaviour: ['Demanding', 'Outcome-focused'], speaking: ['Direct', 'Short questions'], text: 'Demanding, direct and outcome-focused. Asks for facts, impact, response, ownership and timeline, and stays respectful.' },
}

export default function Welcome() {
  return (
    <section className="wrap">
      <div className="welcome">
        <div className="hero">
          <span className="prathosh-avatar">
            <Image src="/media/daniele-ponzo-website.jpg" alt="Daniele Ponzo" fill sizes="76px" />
          </span>
          <span className="badge"><Sparkle />Daniele Ponzo · English for IT professionals · Demo</span>
          <h1>Daniele’s method, practised</h1>
          <p>For IT and tech professionals who work in English as a second language. See how the AI learns Daniele’s method, practise with Johnny, his AI practice assistant, then try a role play under pressure.</p>
          <div className="made">
            <span className="made-l">Made from</span>
            <span className="srcpill">YouTube</span>
            <span className="srcpill">Podcast</span>
            <span className="srcpill"><LinkedIn />LinkedIn</span>
          </div>
        </div>
        <div className="paths">
          <article className="path">
            <div className="peek peek--fig peek--pyr" aria-hidden="true">
              <img src="/media/daniele-ponzo-pyramid.jpg" alt="" />
              <span className="peek-k">Coaching methodology</span>
            </div>
            <div className="path-b">
              <h2>Your coaching method, which the AI learns from</h2>
              <p>See how Daniele’s talks, podcast and posts become his H.A.C.K. method, layer by layer.</p>
              <div className="row">
                <Link href="/daniele-ponzo/methodology" className="btn btn--strong card-link">See how it learns</Link>
              </div>
            </div>
          </article>
          <article className="path">
            <TwinNotebook trainer={JOHNNY_DANIELE} caption="Johnny, Daniele’s assistant" livePath="/daniele-ponzo/live" plain notes={[{ label: 'Text', query: { mode: 'text' } }, { label: 'Voice', query: { mode: 'voice' } }, { label: 'Video', query: {} }]} />
            <div className="path-b">
              <h2>Practise with Johnny</h2>
              <p>Johnny is Daniele’s AI practice assistant. He plays your colleagues in a real situation, then gives you short, honest feedback. He is an AI assistant, not Daniele.</p>
              <div className="row">
                <Link href="/daniele-ponzo/live" className="btn btn--strong card-link">Start practising</Link>
                <span className="meta">{JOHNNY_DANIELE.room.kind}</span>
              </div>
            </div>
          </article>
          <article className="path path--wide">
            <RoleplayPair coachee={ROLE_PLAY.coachee} persona={ROLE_PLAY.persona} label="Your learner" />
            <div className="path-b">
              <h2>{ROLE_PLAY.title}</h2>
              <div className="row">
                <a href={DASH + ROLE_PLAY.slug} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
                <span className="meta">About 5 minutes · opens the role-play app</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={{ ...JOHNNY_DANIELE, id: 'daniele-ponzo' }} />
      </div>
    </section>
  )
}

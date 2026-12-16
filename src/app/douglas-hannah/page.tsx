import Image from 'next/image'
import Link from 'next/link'
import { DOUGLAS_HANNAH } from '@/data.js'
import TrustFooter from '@/components/TrustFooter.jsx'
import CommercialOffer from '@/components/CommercialOffer.jsx'
import { RoleplayPair, TwinNotebook } from '@/components/ProfileCards.jsx'
import { LinkedIn, Sparkle } from '@/components/Icons.jsx'

/* Douglas Hannah (Gies College of Business). A course twin like Prathosh: trained on his 66 MBA 553 lectures. Methodology page from his Interview Best Practice lecture (14 Dec 2026); role play in the Studio (16 Dec 2026). */
/* Course post-its (Lalith, 11 Dec 2026), as on Prathosh's page: the course line goes in as the learner's first
   message and the twin greets with the course (starter_reply in agents.json). */
const COURSES = [
  'Ask me about Entrepreneurship I: Laying the Foundation',
  'Ask me about Entrepreneurship II: Preparing for Launch',
]

/* Douglas's role play in the Studio ("Ask about the past: a customer discovery interview", built with Copilot on 16 Dec 2026).
   Third person. Built on his MBA 553 lecture "Interview Best Practice". Mike's photo is the preset face daniel. */
const ROLE_PLAY = {
  href: 'https://dash.trainertwin.com/roleplay/latencytest-customer-discovery-interview',
  title: 'Ask about the past: a customer discovery interview',
  coachee: { role: 'Student founder', text: 'An MBA student exploring an idea for restaurants, interviewing an owner to learn about his real problems before building anything.', practises: ['Asking about the past', 'Keeping the idea out of it', 'Digging beneath compliments'] },
  persona: { role: 'Restaurant owner', name: 'Mike Russo', photo: '/media/douglas-roleplay-mike.jpg', behaviour: ['Friendly', 'Rushed'], speaking: ['Practical', 'Says yes to be nice'], text: 'Owner of a busy family pizzeria in Chicago for 18 years. Likes students and wants to help, so he says yes to ideas, and only tells real stories when asked about specific past events.' },
}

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
          <article className="path path--wide">
            <RoleplayPair coachee={ROLE_PLAY.coachee} persona={ROLE_PLAY.persona} label="Your student" />
            <div className="path-b">
              <h2>{ROLE_PLAY.title}</h2>
              <div className="row">
                <a href={ROLE_PLAY.href} target="_blank" rel="noopener noreferrer" className="btn btn--strong card-link">Start the role play</a>
                <span className="meta">Opens the role-play app</span>
              </div>
            </div>
          </article>
        </div>
        <TrustFooter twin={DOUGLAS_HANNAH} />
        <CommercialOffer minutes="100+" />
      </div>
    </section>
  )
}

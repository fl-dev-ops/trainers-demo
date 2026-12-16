'use client'

/* "Pricing and next steps": a blue button under a coach's demo cards and trust footer that opens the COMMERCIAL
   section (step 0, sign the NDA and share content, then three steps of how a coach pays, plus two worked packaging examples). Wording and prices from Shyam's
   design (10 Dec 2026). Change prices here, in one place, for every coach page that uses this. */

import { useEffect, useRef, useState } from 'react'

const STEPS = [
  {
    k: 'Before we start',
    title: 'Sign the NDA and share your content',
    items: [
      'We sign an NDA, so your content, methods and coaching style stay yours',
      'Share your recordings, slides and notes, and we build your twin from them',
    ],
  },
  {
    k: 'One-time build',
    price: '$300',
    unit: '',
    items: [
      'We ingest your material to build your twin',
      'A dedicated Customer Success resource',
      'Includes MINUTES design-partner minutes',
    ],
  },
  {
    k: 'Monthly plan',
    price: '$50',
    unit: '/ month onwards',
    lead: 'Keeps the platform running.',
    items: ['$50 for up to 25 participants', '$100 for up to 50 participants', '$300 for 100+ participants, to support the scale and load'],
  },
  {
    k: 'Minute packs',
    price: '$25',
    unit: '/ 100 min, voice and text',
    items: [
      'Minutes don’t expire',
      'Assign minutes to each participant',
      'Set auto-renewal: a participant can pay for more minutes once theirs run out',
    ],
  },
]

const Arrow = () => (
  <svg className="cm-arrow" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/* minutes: design-partner minutes in the build. Default '1,000' (coaches already shown it);
   '100+' for coaches whose demo is still ahead, plus Rita and Yann (Lalith, 16 Dec 2026). */
export default function CommercialOffer({ minutes = '1,000' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (open && ref.current) ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [open])

  return (
    <div className="cm-wrap">
      <button
        type="button"
        className="cm-btn"
        aria-expanded={open}
        aria-controls="cm-section"
        onClick={() => setOpen((v) => !v)}
      >
        Pricing and next steps
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={open ? 'cm-chev cm-chev--up' : 'cm-chev'}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <section id="cm-section" className="cm" ref={ref} aria-labelledby="cm-h">
          <p className="cm-eyebrow" id="cm-h">Commercial</p>
          <h2 className="cm-h">How you would pay: three simple steps</h2>
          <p className="cm-sub">All pricing here is for voice (and text).</p>

          <div className="cm-steps">
            {STEPS.map((s, i) => (
              <div className="cm-step-wrap" key={s.k}>
                <div className="cm-step">
                  <span className="cm-n">{i}</span>
                  <span className="cm-k">{s.k}</span>
                  {s.title ? <span className="cm-title">{s.title}</span> : <span className="cm-price"><strong>{s.price}</strong>{s.unit && <small>{s.unit}</small>}</span>}
                  {s.lead && <p className="cm-lead">{s.lead}</p>}
                  <ul>{s.items.map((t) => <li key={t}>{t.replace('MINUTES', minutes)}</li>)}</ul>
                </div>
                {i < STEPS.length - 1 && <Arrow />}
              </div>
            ))}
          </div>
          <p className="cm-note">All prices in USD, inclusive of taxes, for voice and text. As a design partner, your build includes <b>{minutes} minutes</b> to test with past clients.</p>

          <div className="cm-ways">
            <h3>Two ways our coaches package it</h3>
            <div className="cm-ways-grid">
              <div className="cm-way">
                <span className="cm-way-k">Way 1 · By the hour</span>
                <dl>
                  <div><dt>10 participants × 60 min</dt><dd>600 min</dd></div>
                  <div><dt>6 minute packs</dt><dd>$150</dd></div>
                  <div><dt>Monthly plan (up to 25 participants)</dt><dd>$50</dd></div>
                  <div className="cm-total"><dt>Your cost for the month</dt><dd>$200</dd></div>
                </dl>
                <p className="cm-call">That’s <b>$20 per participant</b>. Set your price above that.</p>
              </div>
              <div className="cm-way">
                <span className="cm-way-k">Way 2 · By the exercise</span>
                <dl>
                  <div><dt>Role play</dt><dd>15 min</dd></div>
                  <div><dt>Debrief with your twin</dt><dd>10 min</dd></div>
                  <div className="cm-total"><dt>One exercise</dt><dd>25 min</dd></div>
                </dl>
                <p className="cm-call">That’s about <b>$6.25 per participant per exercise</b>. Set your price above that.</p>
              </div>
            </div>
            <p className="cm-close">These are just ideas. We can help you work out how to package this for your learners.</p>
          </div>
        </section>
      )}
    </div>
  )
}

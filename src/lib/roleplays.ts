// Demo role plays: our old dashboard slug -> the TrainerTwin Studio slug (dash.trainertwin.com).
// studio: null means the role play isn't in the Studio yet, so its card keeps the old link.
// Fill a studio slug in here (GET /api/v1/scenarios lists them) and the card starts the call on this site.
export const ROLEPLAYS: Record<string, { trainer: string; studio: string | null; title?: string }> = {
  'hand-the-ticket-queue-to-ai': { trainer: 'aishwarya-reganti', studio: null },
  'explain-the-new-strategy-so-it-lands': { trainer: 'antoni', studio: null },
  'the-one-to-one-you-keep-putting-off-liam-team-lead-bevan-bro': { trainer: 'bevan-broadbent', studio: null },
  'do-you-speak-english-well': { trainer: 'cecilia-pellet-many', studio: null },
  'just-send-me-a-proposal': { trainer: 'clive-miller', studio: null },
  'we-have-no-budget': { trainer: 'colly-graham', studio: null },
  'communication-under-pressure': { trainer: 'daniele-ponzo', studio: null },
  'coach-your-top-rep': { trainer: 'darren-mitchell', studio: null },
  'five-minutes-with-a-distracted-ceo-karim-flo-akinbiyi': { trainer: 'flo-akinbiyi', studio: null },
  'hold-your-price-with-procurement': { trainer: 'gopal-rajguru', studio: null },
  'defend-your-forecast-in-the-s-op-meeting': { trainer: 'jameel', studio: null },
  'it-s-not-in-the-budget-graham-cfo-marcus-cauchi': { trainer: 'marcus-cauchi', studio: null },
  'ask-for-the-next-level': { trainer: 'natalie-serebrennik', studio: null },
  'sales-options-collector': { trainer: 'olga', studio: null },
  'sales-wait-and-see-investor': { trainer: 'olga', studio: null },
  'defend-your-project-in-the-viva': { trainer: 'prathosh', studio: null },
  'announce-the-price-increase': { trainer: 'rob-snoeijen', studio: null },
  'the-boutique-client': { trainer: 'sascha-winter', studio: null },
  'the-first-meeting': { trainer: 'sean-weafer', studio: null },
  'this-won-t-sell-in-my-store': { trainer: 'shehzad-mukadam', studio: null },
  'the-deal-that-s-with-the-decision-maker': { trainer: 'shelley-walters', studio: null },
  'your-first-one-to-one-as-the-new-ceo': { trainer: 'tony-latimer', studio: null },
  'the-first-meeting-with-a-production-director': { trainer: 'werner-hess', studio: null },
  'the-car-that-isn-t-ready': { trainer: 'yann-thepaut', studio: 'latencytest-car-not-ready', title: 'The car that isn’t ready' },
}

export const OLD_DASH = 'https://dash.roleplay.foreverlearning.in/agents/'

/** Where a role-play card should go: our in-site call when the Studio slug is known, else the old app. */
export function roleplayTarget(slug: string): { href: string; inSite: boolean } {
  const r = ROLEPLAYS[slug]
  // Studio role plays open the Studio dashboard directly (the SDRs are signed in there), not our own /roleplay page.
  return r?.studio ? { href: `https://dash.trainertwin.com/roleplay/${r.studio}`, inSite: false } : { href: OLD_DASH + slug, inSite: false }
}

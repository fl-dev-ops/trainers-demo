export const TWIN = {
  participantName: 'Candidate', // mock interview: the learner is a candidate
  id: 'olga',
  name: 'Olga Sinenko',
  firstName: 'Olga',
  initials: 'OS',
  video: '/media/olga-intro.mp4',
  demo: 'https://www.loom.com/share/5d5335a668de4abebec06d4c2271f7d0',
  poster: '/media/olga-intro-poster.jpg',
  face: '/media/olga-face.jpg',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
}

export const JAMEEL = {
  participantName: 'Candidate', // mock interview: the learner is a candidate
  id: 'jameel',
  name: 'Jameel',
  firstName: 'Jameel',
  initials: 'J',
  face: '/media/jameel-face.png',
  portraitClass: 'jameel-portrait',
  room: {
    kind: 'Interview practice · Demo',
    title: 'Demand Planner Job',
    scenario: 'Jameel’s AI twin is ready to help you prepare for a Demand Planner Job based on top 10 frequently asked questions. During the interaction, the twin will also share tips on how to answer these questions effectively to impress your potential employer.',
  },
}

export const PRATHOSH = {
  id: 'prathosh',
  name: 'Prathosh A P',
  // The agent answers the course post-it as the first message (starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Prathosh',
  initials: 'PA',
  face: '/media/prathosh-face.jpg',
  video: '/media/prathosh-intro.mp4',
  poster: '/media/prathosh-intro-poster.jpg',
  // Wide crop for short, wide containers (welcome card, live tile) so his whole face stays visible.
  portrait: '/media/prathosh-portrait.jpg',
  portraitClass: 'prathosh-portrait',
  room: {
    kind: 'Course Q&A · Demo',
    title: 'Mathematical Foundations of ML',
    scenario: 'Prathosh’s AI twin answers your doubts on his NPTEL course, Mathematical Foundations of Machine Learning (IISc Bengaluru), and points you to the lecture where each topic is covered. It is a pedagogical aid, not a replacement for Prathosh.',
  },
}

export const ANTONI = {
  id: 'antoni',
  name: 'Antoni Lacinai',
  firstName: 'Antoni',
  initials: 'AL',
  face: '/media/antoni-face.png',
  room: {
    kind: 'Pitch practice · Demo',
    title: 'Practise your pitch',
    scenario: 'Antoni’s AI twin will get to know you, listen to your pitch and give you feedback the way he does. It is a demo and not a replacement for Antoni.',
  },
}

export const JOHNNY_DANIELE = {
  id: 'johnny-daniele',
  name: 'Johnny',
  firstName: 'Johnny',
  initials: 'J',
  face: '/media/johnny-daniele-face.png',
  room: {
    kind: 'English for IT professionals · Demo',
    title: 'Practise speaking English at work',
    scenario: 'Johnny, Daniele Ponzo’s practice assistant for IT and tech professionals who work in English, will set up the situation, play the people in the room and give you feedback at the end. He is an AI assistant, not Daniele.',
  },
}

export const DARREN_MITCHELL = {
  id: 'darren-mitchell',
  name: 'Darren Mitchell',
  firstName: 'Darren',
  initials: 'DM',
  face: '/media/darren-mitchell-headshot.jpg',
  portrait: '/media/darren-mitchell-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about leading your team',
    scenario: 'Darren’s AI twin will answer your questions about leading a sales team, coaching salespeople and building a sales culture. It was made only for this demo and is not a replacement for Darren.',
  },
}

export const MARCUS_CAUCHI = {
  id: 'marcus-cauchi',
  name: 'Marcus Cauchi',
  firstName: 'Marcus',
  initials: 'MC',
  face: '/media/marcus-cauchi-headshot-v2.jpg',
  portrait: '/media/marcus-cauchi-portrait-v2.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about prospecting and selling',
    scenario: 'Marcus’s AI twin will answer your questions about prospecting, finding the right customers, budget conversations and selling as your buyer’s ally. It was made only for this demo and is not a replacement for Marcus.',
  },
}

export const BEVAN_BROADBENT = {
  id: 'bevan-broadbent',
  name: 'Bevan Broadbent',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Bevan',
  initials: 'BB',
  face: '/media/bevan-broadbent-headshot.jpg',
  portrait: '/media/bevan-broadbent-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about leading and letting go',
    scenario: 'Bevan’s AI twin will help you look at delegation, trusting your team, self-doubt and the problem behind the problem. It was made only for this demo and is not a replacement for Bevan.',
  },
}

export const FLO_AKINBIYI = {
  id: 'flo-akinbiyi',
  name: 'Flo Akinbiyi',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Flo',
  initials: 'FA',
  face: '/media/flo-akinbiyi-headshot.jpg',
  portrait: '/media/flo-akinbiyi-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about speaking and connecting',
    scenario: 'Flo’s AI twin will help you with stage fright, energy and presence, and connecting with people the human-first way. It was made only for this demo and is not a replacement for Flo.',
  },
}

export const GOPAL_RAJGURU = {
  id: 'gopal-rajguru',
  name: 'Gopal RajGuru',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Gopal',
  initials: 'GR',
  face: '/media/gopal-rajguru-headshot.jpg',
  portrait: '/media/gopal-rajguru-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about selling, negotiating and leading',
    scenario: 'Gopal’s AI twin will help you with B2B selling, the customer’s buying journey, negotiation and giving feedback as a leader. It was made only for this demo and is not a replacement for Gopal.',
  },
}

export const SEAN_WEAFER = {
  id: 'sean-weafer',
  name: 'Seán Weafer',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Seán',
  initials: 'SW',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/sean-weafer-headshot.jpg',
  portrait: '/media/sean-weafer-headshot.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about selling as a trusted advisor',
    scenario: 'Seán’s AI twin will help you with business development, client conversations, building trust and leading a sales team. It was made only for this demo and is not a replacement for Seán.',
  },
}

export const CLIVE_MILLER = {
  id: 'clive-miller',
  name: 'Clive Miller',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Clive',
  initials: 'CM',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/clive-miller-headshot.jpg',
  portrait: '/media/clive-miller-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about winning complex sales',
    scenario: 'Clive’s AI twin will help you with selling complex B2B solutions, getting customers to engage, qualifying deals and leading a sales team. It was made only for this demo and is not a replacement for Clive.',
  },
}

export const SHEHZAD_MUKADAM = {
  id: 'shehzad-mukadam',
  name: 'Shehzad Mukadam',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Shehzad',
  initials: 'SM',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/shehzad-mukadam-headshot-v2.jpg',
  portrait: '/media/shehzad-mukadam-portrait-v2.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about sales training and leadership',
    scenario: 'Shehzad’s AI twin will help you with sales training that sticks, leading and coaching managers, handling objections and building trust with clients. It was made only for this demo and is not a replacement for Shehzad.',
  },
}

export const NATALIE_SEREBRENNIK = {
  id: 'natalie-serebrennik',
  name: 'Natalie Serebrennik',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Natalie',
  initials: 'NS',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/natalie-serebrennik-headshot-v2.jpg',
  portrait: '/media/natalie-serebrennik-portrait-v2.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about getting seen and promoted',
    scenario: 'Natalie’s AI twin will help you with getting seen at work, going for a promotion, executive presence and hard conversations with your manager. It was made only for this demo and is not a replacement for Natalie.',
  },
}

export const SHELLEY_WALTERS = {
  id: 'shelley-walters',
  name: 'Shelley Walters',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Shelley',
  initials: 'SW',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/shelley-walters-headshot.jpg',
  portrait: '/media/shelley-walters-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about B2B sales and sales leadership',
    scenario: 'Shelley’s AI twin will help you with building confidence in sales, managing your pipeline, coaching your sales team and winning bigger B2B deals. It was made only for this demo and is not a replacement for Shelley.',
  },
}

export const TONY_LATIMER = {
  id: 'tony-latimer',
  name: 'Tony Latimer',
  firstName: 'Tony',
  initials: 'TL',
  face: '/media/tony-latimer-headshot.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about your transition',
    scenario: 'Tony’s AI twin will answer your questions about stepping into a CEO or senior leadership role, building a leadership team and coaching. It is a demo and not a replacement for Tony.',
  },
}

export const AISHWARYA_REGANTI = {
  id: 'aishwarya-reganti',
  name: 'Aishwarya Reganti',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Aishwarya',
  initials: 'AR',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/aishwarya-reganti-dp.jpg',
  portrait: '/media/aishwarya-reganti-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about building AI products and AI engineering',
    scenario: 'Aishwarya’s AI twin will help you with building AI products that work in production, evals, AI agents and getting into AI engineering. It was made only for this demo and is not a replacement for Aishwarya.',
  },
}

export const ERICA_SCARLETT = {
  id: 'erica-scarlett',
  name: 'Erica Scarlett',
  firstName: 'Erica',
  initials: 'ES',
  participantName: 'User',
  face: '/media/erica-scarlett-headshot.jpg',
  portrait: '/media/erica-scarlett-headshot.jpg',
  room: {
    kind: 'Methodology · Demo',
    title: 'How Erica’s twin learns',
    scenario: 'Methodology demo only. There is no live twin for Erica yet.',
  },
}

export const NANDY_MANON = {
  id: 'nandy-manon',
  name: 'Nandy Mañón',
  firstName: 'Nandy',
  initials: 'NM',
  participantName: 'User',
  face: '/media/nandy-manon-headshot.jpg',
  portrait: '/media/nandy-manon-headshot.jpg',
  room: {
    kind: 'Methodology · Demo',
    title: 'How Nandy’s twin learns',
    scenario: 'Methodology demo only. There is no live twin for Nandy yet.',
  },
}

export const ALBANDERY_ALASHI = {
  id: 'albandery-alashi',
  name: 'Albandery Alashi',
  firstName: 'Albandery',
  initials: 'AA',
  participantName: 'User',
  face: '/media/albandery-alashi-headshot.jpg',
  portrait: '/media/albandery-alashi-headshot.jpg',
  room: {
    kind: 'Methodology · Demo',
    title: 'How Albandery’s twin learns',
    scenario: 'Methodology demo only. There is no live twin for Albandery yet.',
  },
}

export const ROB_SNOEIJEN = {
  id: 'rob-snoeijen',
  name: 'Rob Snoeijen',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Rob',
  initials: 'RS',
  participantName: 'User',
  face: '/media/rob-snoeijen-headshot.jpg',
  portrait: '/media/rob-snoeijen-headshot.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about selling, persuading and closing',
    scenario: 'Rob’s AI twin will help you with finding new customers, persuading with facts and proof, handling price discussions and closing the deal, based on his book Sales-ABC and his trainings. It answers in English; Rob’s own material is in Dutch. It was made only for this demo and is not a replacement for Rob.',
  },
}

export const SASCHA_WINTER = {
  id: 'sascha-winter',
  name: 'Sascha Winter',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Sascha',
  initials: 'SW',
  participantName: 'User',
  face: '/media/sascha-winter-headshot.jpg',
  portrait: '/media/sascha-winter-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about presenting and public speaking',
    scenario: 'Sascha’s AI twin will help you with presenting, public speaking and leading with confidence. It was made only for this demo and is not a replacement for Sascha.',
  },
}

export const WERNER_HESS = {
  id: 'werner-hess',
  name: 'Werner Hess',
  firstName: 'Werner',
  initials: 'WH',
  participantName: 'User',
  face: '/media/werner-hess-headshot-v2.jpg',
  portrait: '/media/werner-hess-portrait-v2.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about selling and sales coaching',
    scenario: 'Werner’s AI twin will help you with Relationship Centered Selling, coaching your sales team and growing your sales, from his books, papers and playbooks. It was made only for this demo and is not a replacement for Werner.',
  },
}

export const NEIL_RUITERS = {
  id: 'neil-ruiters',
  name: 'Neil Ruiters',
  // Lets the QnA and Role play review post-its use the agent's own openings (ama_reply, review_reply in agents.json).
  starterInRoom: true,
  firstName: 'Neil',
  initials: 'NR',
  participantName: 'User',
  face: '/media/neil-ruiters-headshot-v3.jpg',
  portrait: '/media/neil-ruiters-portrait-v3.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about speaking with confidence and leading conversations',
    scenario: 'Neil’s AI twin will help you speak with confidence, prepare a difficult conversation with your team, give feedback, and plan a presentation or pitch, using his Inside-Out approach and his C.O.N.N.E.C.T. framework. It was made only for this demo and is not a replacement for Neil.',
  },
}

export const RITA_BERRADA = {
  id: 'rita-berrada',
  name: 'Rita Berrada',
  firstName: 'Rita',
  initials: 'RB',
  participantName: 'User',
  face: '/media/rita-berrada-headshot-v3.jpg',
  portrait: '/media/rita-berrada-portrait-v3.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about speaking up with confidence',
    scenario: 'Rita’s AI twin will help you tame stage fright, prepare and structure a talk, get ready for a job interview and speak up in meetings, from her posts and videos (in French; the twin answers in English). It was made only for this demo and is not a replacement for Rita.',
  },
}

export const DOUGLAS_HANNAH = {
  id: 'douglas-hannah',
  name: 'Douglas Hannah',
  // The agent answers the course post-it as the first message (starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Douglas',
  initials: 'DH',
  participantName: 'User',
  face: '/media/douglas-hannah-headshot.jpg',
  portrait: '/media/douglas-hannah-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about his courses or about Douglas',
    scenario: 'Douglas’s AI twin will help you with the ideas from his entrepreneurship courses (finding and testing a venture idea, customer discovery, business models, pricing and unit economics, building a team, and raising money) and answer questions about Douglas himself: his background, teaching and talks. It was made only for this demo and is not a replacement for Douglas.',
  },
}

export const CECILIA_PELLET_MANY = {
  id: 'cecilia-pellet-many',
  name: 'Cécilia Pellet-Many',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Cécilia',
  initials: 'CP',
  participantName: 'User',
  face: '/media/cecilia-pellet-many-headshot-v2.jpg',
  portrait: '/media/cecilia-pellet-many-portrait-v2.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about speaking English at work',
    scenario: 'Cécilia’s AI twin will help you speak English at work with more confidence, work on your accent, and prepare pitches, presentations and job interviews in English. It was made only for this demo and is not a replacement for Cécilia.',
  },
}

export const YANN_THEPAUT = {
  id: 'yann-thepaut',
  name: 'Yann Thepaut',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Yann',
  initials: 'YT',
  participantName: 'User',
  face: '/media/yann-thepaut-headshot.jpg',
  portrait: '/media/yann-thepaut-headshot.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about dealer performance and customer experience',
    scenario: 'Yann’s AI twin will help you with dealer performance, customer experience and NPS, and coaching sales and service teams. It was made only for this demo and is not a replacement for Yann.',
  },
}

export const COLLY_GRAHAM = {
  id: 'colly-graham',
  name: 'Colly Graham',
  // The agent answers the welcome-page starter as the first message (needs starter_reply in agents.json).
  starterInRoom: true,
  firstName: 'Colly',
  initials: 'CG',
  participantName: 'User', // the learner's tile label in the live room
  face: '/media/colly-graham-headshot.jpg',
  portrait: '/media/colly-graham-portrait.jpg',
  room: {
    kind: 'Ask me anything · Demo',
    title: 'Ask about selling, buyers and your sales mindset',
    scenario: 'Colly’s AI twin will help you with brain-based selling, handling objections, discovery questions, your sales mindset and using AI in sales. It was made only for this demo and is not a replacement for Colly.',
  },
}

export const SOURCES = [
  ['YouTube', '108 videos · 211 Shorts', [
    ['Dubai 2008 vs 2026: Is 2008 Happening Again?', '134K views'],
    ['2025 Dubai Real Estate Market Correction', '29K views'],
    ['4 Questions That Kill Your Dubai Real Estate Deals in 2026', 'Sales training'],
    ['FULL SALES COURSE: Dubai Real Estate 2026', 'Course'],
  ]],
  ['LinkedIn', '665 posts · 2017 to 2026', [
    ['“Readiness” is a myth — action creates clarity', 'Sept 2025'],
    ['The promotion secret nobody tells', 'Oct 2025'],
  ]],
  ['Instagram', '32 posts', [['@olga_sinenko.official', 'Reels and carousels']]],
  ['X', '2 posts', [['Too few to learn your style from', 'Used for facts only']]],
]

/* Role plays shown on the live page (/live?s=<id>). The first one is the default. */
export const SCENARIOS = [
  {
    id: 'disappeared',
    title: 'My client disappeared',
    tag: 'Agent question · After the call',
    initials: 'P',
    participant: 'Priya · Agent · AI',
    quote: '“He said, ‘Just send me some options.’ I sent three. Now… nothing.”',
    // What the agent says to the twin when this row is clicked (sent as the first message).
    ask: 'My client said, just send me some options. I sent three. Now nothing.',
    scenario: 'Priya sent options after a good call. The investor went quiet. She asks you what went wrong.',
    cues: [
      'Tell her what happened',
      'Share your opening, word for word',
      'Ask what you should have said',
      'Bring your next objection',
    ],
  },
  {
    id: 'prices',
    title: "I'll wait for prices to drop",
    tag: 'Objection · Investor',
    initials: 'I',
    participant: 'Investor · AI',
    quote: '“I\'ll wait for prices to drop.”',
    ask: 'My client says he’ll wait for prices to drop.',
    scenario: 'An investor expects a 30% drop and wants to wait.',
    cues: [
      "Don't argue with the market",
      'Let him say Dubai will recover',
      'Find his real reason',
    ],
  },
]

/* "Ask me anything" on Olga's page: the live room shows this instead of a role play. */
export const OLGA_AMA = {
  id: 'ama',
  title: 'Ask me anything',
  tag: 'Your clients · Your objections',
  initials: 'Y',
  participant: 'You · Agent',
  quote: 'Ask me anything',
  ask: '',
  scenario: 'Ask Olga’s twin about any client objection or difficult conversation.',
  cues: [
    'Tell her what your client said, word for word',
    'Share what you said before it',
    'Ask what you could say next',
  ],
}

/* Sources for Jameel and Prathosh, from fl-dev-ops/trainertwin-lore (users/<id>/data). */
JAMEEL.sourceSummary = '184 videos · 235 Shorts · 825 LinkedIn posts'
JAMEEL.sources = [
  ['YouTube', '184 videos · 235 Shorts', [
    ['TOP 5 FREE Supply Chain Courses for Beginners', '87K views'],
    ['Top 5 FREE Logistics Courses You MUST Take!', '51K views'],
    ['TOP 5 Supply Chain CERTIFICATIONS', '45K views'],
    ['Top 5 Supply Chain Interview Questions (and How to Get Hired!)', '33K views'],
  ]],
  ['LinkedIn', '825 posts · 2015 to 2026', [
    ['Celebrating 15 incredible years at Mars Inc.', 'Aug 2025'],
    ['25,000 subscribers — thank you!', 'Sept 2026'],
  ]],
]

PRATHOSH.sourceSummary = '89 videos'
PRATHOSH.sources = [
  ['YouTube', '89 videos', [
    ['Pedagogy with AI', '295K views'],
    ['Survival with AI', '95K views'],
    ['Lec 1 - Deep Generative Models: Intro to Probability Theory', '12K views'],
    ['Lec 12 - Deep Generative Models: Diffusion Models part 2', '10K views'],
  ]],
  // ['LinkedIn', '272 posts · 2016 to 2026', [
  //   ['A 15-year-old dream has come true: open-sourcing Sanskrit shloka chanting', 'June 2026'],
  //   ['Announcing “Mathematical Foundations of Generative AI”', 'May 2025'],
  //   ['I just completed teaching another NPTEL course', 'Oct 2026'],
  // ]],
]

/* Sources for Antoni, from fl-dev-ops/trainertwin-lore (users/antoni-lacinai/data). */
ANTONI.sourceSummary = '97 videos · 110 Shorts · 1,314 LinkedIn posts · 343 Instagram posts'
ANTONI.sources = [
  ['YouTube', '97 videos · 110 Shorts', [
    ['3 Ways to Manipulate You', '2.2K views'],
    ['PowerPoint for dummies', '1.1K views'],
    ['How to Handle People Who Talk Too Much – Communication Hack', '1.1K views'],
    ['The Difference Between an Optimist and a Pessimist', '1.1K views'],
  ]],
  ['LinkedIn', '1,314 posts · 2020 to 2026', [
    ['The management team is dead! Ledningsgruppen är död!', 'Oct 2023'],
    ['Vill du ha 21 tips på att få människor att minnas vad du säger?', 'Feb 2020'],
  ]],
  ['Instagram', '343 posts', [['@antonilacinai', 'Reels and carousels']]],
]

/* Sources for Tony, from fl-dev-ops/trainertwin-lore (users/tony-latimer/data). */
TONY_LATIMER.sourceSummary = '10 videos · 4 Shorts · 500 LinkedIn posts · 49 Instagram posts'
TONY_LATIMER.sources = [
  ['YouTube', '10 videos · 4 Shorts', [
    ['The power of energy in coaching. Coaching Gary to a life changing breakthrough.', 'Coaching demo'],
    ['ICF Coaching Competency 6: The Dilemma for MCC Master Coach', 'Masterclass'],
    ['Competency 7. Evokes Awareness; How do you do it?', 'Masterclass'],
    ['ICF Armenia - Coaching at the Speed of Thought', 'Talk'],
  ]],
  ['LinkedIn', '500 posts · 2023 to 2026', [
    ['Honoured to deliver the opening keynote at the India Coaching Conclave', 'June 2026'],
    ['“ICF has ruined coaching!” Really?', 'Oct 2025'],
  ]],
  ['Instagram', '49 posts', [['@tonylatimermcc', 'Posts and reels']]],
]

/* Sources for Darren: his own words only, never a podcast guest's. The voice comes from one 11-second YouTube clip. */
DARREN_MITCHELL.sourceSummary = 'Podcast episodes · LinkedIn posts · articles · 1 YouTube clip for the voice'
DARREN_MITCHELL.sources = [
  ['Podcast', 'Darren’s own words only', [
    ['The Exceptional Sales Leader Podcast', 'Solo episodes and his own lines in interviews, never a guest’s view'],
  ]],
  ['LinkedIn', 'Darren’s posts', [
    ['Darren Mitchell on LinkedIn', 'His own posts'],
  ]],
  ['Articles', 'Darren’s articles', [
    ['Darren’s articles on sales leadership', 'His own writing'],
  ]],
  ['YouTube', '1 clip · voice only', [
    ['Exceptional leaders focus on serving, not shining – Darren Mitchell', '11 seconds, 4:34 to 4:45'],
  ]],
]

/* Sources for Marcus: his own words only, never a host's or guest's. */
MARCUS_CAUCHI.sourceSummary = '32 YouTube interviews · 1 podcast episode · 1,541 LinkedIn posts'
MARCUS_CAUCHI.sources = [
  ['YouTube', '32 interviews · 2021 to 2026 · Marcus’s own words only', [
    ['The Price of Pipeline: Helping Buyers or Chasing a Yes? | Marcus Cauchi | RevChat', '2026'],
    ['Almost Everything Modern Sales Teaches is Backwards.', '2026'],
    ['Why Your Prospecting Fails Before the First Call | Peter Cleary & Tom Stearns', '2026'],
    ['Why Buyers Don’t Trust Salespeople — And What CEOs Can Do About It | Andy Hough & Marcus Cauchi', '2026'],
    ['From Challenger to Framemaking: Redefining Modern B2B Sales with Karl Schmidt', '2026'],
    ['Hot Revenue Webinar 2 (Audio) - The Ally Method with Dan Pfister, Suzanne and Marcus Cauchi', '2025'],
    ['S01PS03 Marcus Cauchi Pitchslap', '2025'],
    ['Mastering Human-to-Human Sales in an AI World - Trust, Debt, and Process | Marcus Cauchi (Ep. 8…', '2025'],
    ['The SALES STRATEGY You Need: Build Trust & Grow Revenue | Marcus Cauchi’s Ally Method | Ep. 17', '2025'],
    ['Transforming Sales Through Intelligent Systems with Marcus Cauchi', '2025'],
    ['Decommunity Podcast Ep 20: Marcus Cauchi & Dan Pfister', '2024'],
    ['Why You Should Never Sell Using Pain with the April Fool Marcus Cauchi - FFF EP137', '2024'],
    ['Surviving Market Waves: Shifting Sales Approaches for winning Outcomes | Marcus Cauchi Ep-8', '2024'],
    ['The Motivated Business Show with Marcus Cauchi', '2024'],
    ['Enlisting Board Members to Your Ideas - Veblen Expert Series with Marcus Cauchi', '2024'],
    ['How to Sell, with Marcus Cauchi and Benjamin Dennehy', '2024'],
    ['5.9 Transforming Sales Through People-Centric Strategies with Marcus Cauchi', '2024'],
    ['Principled Selling: What Questions Are You Not Asking Yourself with Marcus Cauchi #083', '2023'],
    ['Marcus Cauchi on Balancing Values, Service, and Inner Peace in sales', '2023'],
    ['How to be the best salesperson you can be with Marcus Cauchi', '2023'],
    ['E1 Making mistakes is the only way to fly with Marcus Cauchi', '2022'],
    ['Marcus Cauchi: The sales pressure is high, how to convert it to an inspirational spirit in your…', '2022'],
    ['Buyer safety and why it’s crucial to safety and risk professionals, with Marcus Cauchi', '2022'],
    ['How to Drive Permanent Improvement in Your Company - with Marcus Cauchi', '2021'],
    ['Scale Your Sales #104: Marcus Cauchi – How Sales Management Reduces Customer Churn Rate', '2021'],
    ['Delivering customer satisfaction, every time (with Marcus Cauchi)', '2021'],
    ['What It Takes To Succeed In Channel Sales With Marcus Cauchi', '2021'],
    ['How to successfully make channel sales work | HWS Partnerships with Marcus Cauchi', '2021'],
    ['Making Sales a Force for Good (Ft. Marcus Cauchi) | DTRH Podcast | Ep.26', '2021'],
    ['Making Sales A Force For Good with Marcus Cauchi', '2021'],
    ['Talking Sales with Marcus Cauchi', '2021'],
    ['Marcus Cauchi Full Interview', '2021'],
  ]],
  ['Podcast', '1 episode', [
    ['Sales Reinvented 243: Why You Must Prospect for Choice', 'Marcus’s answers only'],
  ]],
  ['LinkedIn', '1,541 posts', [
    ['Marcus Cauchi on LinkedIn', 'His own posts, January 2025 to November 2026'],
  ]],
]

BEVAN_BROADBENT.sourceSummary = '158 LinkedIn posts · 4 client video interviews'
BEVAN_BROADBENT.sources = [
  ['LinkedIn', '158 posts', [
    ['Bevan Broadbent on LinkedIn', 'His own posts, November 2024 to November 2026'],
  ]],
  ['Video', '4 client interviews', [
    ['Ivana Galic talks to Bevan about coaching with him', 'coachbevan.com'],
    ['Tania talks to Bevan about coaching with him', 'coachbevan.com'],
    ['Matt Barlow talks to Bevan about coaching with him', 'coachbevan.com'],
    ['Marie talks to Bevan about coaching with him', 'coachbevan.com'],
  ]],
]

FLO_AKINBIYI.sourceSummary = '605 LinkedIn posts · 42 YouTube videos · 56 website pages'
FLO_AKINBIYI.sources = [
  ['LinkedIn', '605 posts', [
    ['Flo Akinbiyi on LinkedIn', 'His own posts, January 2024 to November 2026'],
  ]],
  ['YouTube', '42 videos', [
    ['TEDxRWA: The Human Edge, skills to thrive in the future of work', 'TEDx talk'],
    ['Web Summit Lisbon: the voice as a marketing tool', 'Talk'],
    ['Interview with Helen Farmer', 'Dubai Eye 103.8 radio'],
    ['Effective communication skills for success', 'Skillionaires podcast'],
    ['The communication tricks that make people instantly like you', 'Podcast with Mehran Rowshan'],
    ['The power of communication', 'Word Café podcast'],
    ['Memorable Moment', 'Dubai One interview'],
    ['Three techniques to combat stage fright', 'Short'],
  ]],
  ['Website', '56 pages', [
    ['flo-akinbiyi.com', 'Service pages and 35 blog posts'],
  ]],
]

GOPAL_RAJGURU.sourceSummary = '7 YouTube videos · 16 LinkedIn posts · 22 website pages'
GOPAL_RAJGURU.sources = [
  ['YouTube', '7 videos', [
    ['The Art and Science of Selling', 'Beecon Elite masterclass'],
    ['AVL Keynote: creating customer value in the digital selling age', 'Keynote'],
    ['Speaker Sourcing Contest Final: the teabag effect', 'Nordic Business Forum talk'],
    ['World-Class Negotiator: top 3 tips', 'Aalto EE video'],
    ['Expert Keynote Speaker on sales, leadership and negotiation', 'Oration Speakers interview'],
    ['Pod_Bacula Ep 04', 'Podcast interview'],
    ['Executive Interview', 'NO FEAR community'],
  ]],
  ['LinkedIn', '16 posts', [
    ['Gopal RajGuru on LinkedIn', 'His own posts, 2018 to 2026'],
  ]],
  ['Website', '22 pages', [
    ['innovateandgrow.com', 'His own posts and his team’s programme pages'],
  ]],
]

SEAN_WEAFER.sourceSummary = '54 videos and podcasts · 182 LinkedIn posts · 22 website pages'
SEAN_WEAFER.sources = [
  ['YouTube', '53 videos', [
    ['SalesMentor Pro channel', '46 of his own videos, keynotes to short tips'],
    ['The Highly Trusted Advisor', 'Life’s a Pitch podcast'],
    ['Sales Alchemy: The Power to Influence', 'The Inner Entrepreneur podcast'],
    ['Why Technical Experts Fail at Sales', 'FailCraft podcast'],
    ['What Great Sales Communicators Do Differently', 'Ideas on Stage podcast'],
  ]],
  ['Podcast', '1 episode', [
    ['Interview with Sean Weafer', 'Entrepreneurs Visiting Victor'],
  ]],
  ['LinkedIn', '182 posts', [
    ['Seán Weafer on LinkedIn', 'His own posts, Nov 2024 to 2026'],
  ]],
  ['Website', '22 pages', [
    ['salesmentor.pro and seanweafer.com', 'His programme pages and blog posts'],
  ]],
]

CLIVE_MILLER.sourceSummary = '13 videos and podcasts · 18 LinkedIn posts'
CLIVE_MILLER.sources = [
  ['YouTube', '13 videos', [
    ['The Adaptive Edge Podcast EP 04', 'Complex B2B sales and the CLEAR model'],
    ['Pitch The Solution Early And They Stop Needing You', 'Consulting Rainmakers interview'],
    ['Selling Before the Internet', 'What can we learn from selling before the internet'],
    ['Sales Success Formula', 'His own short course'],
    ['Accelerate Learning', 'His own short courses on learning and behaviour change'],
  ]],
  ['LinkedIn', '18 posts', [
    ['Clive Miller on LinkedIn', 'His own posts, 2025 to 2026'],
  ]],
]

SHEHZAD_MUKADAM.sourceSummary = '289 LinkedIn posts · 118 Instagram posts and reels'
SHEHZAD_MUKADAM.sources = [
  ['LinkedIn', '289 posts', [
    ['Shehzad Mukadam on LinkedIn', 'His own posts, 2024 to 2026'],
  ]],
  ['Instagram', '118 posts and reels', [
    ['@lifebyshehzad', 'His own reels and posts, 2025 to 2026'],
  ]],
]

NATALIE_SEREBRENNIK.sourceSummary = '4 YouTube videos · 378 LinkedIn posts · 29 website pages'
NATALIE_SEREBRENNIK.sources = [
  ['YouTube', '4 videos', [
    ['Advance your career', 'Guest interview'],
    ['Essential leadership mindset shift', 'Her own Short'],
    ['3 tips to grow your career', 'Her own Short'],
    ['Make office politics work for you', 'Her own Short'],
  ]],
  ['LinkedIn', '378 posts', [
    ['Natalie Serebrennik on LinkedIn', 'Her own posts, 2024 to 2026'],
  ]],
  ['Website', '29 pages', [
    ['natalieserebrennik.com', 'Coaching, services, guides and blog'],
  ]],
]

SHELLEY_WALTERS.sourceSummary = '44 videos, talks and podcasts · 80 LinkedIn posts · 75 website pages'
SHELLEY_WALTERS.sources = [
  ['YouTube', '42 videos and talks, 2 podcast interviews', [
    ['You don’t make a sale, you build a sale', 'Speaking Business podcast, 2022'],
    ['HybriCON keynote and webinars', 'HybriCON 2022'],
    ['Remote selling with Shelley Walters', 'Session with audience Q&A, 2021'],
    ['702 Masterclass on Sales', 'Radio, 2020'],
    ['Shelley Walters on Business Day TV', 'TV interview, 2016'],
    ['The Future of Sales and Selling', 'Future-Fit Fridays podcast, 2021'],
    ['Empathy, accountability and commercial …', 'Long interview, 2026'],
    ['Most sales meetings fail: these 4 fixes', 'Her own video, 2026'],
    ['Negotiate like a pro', 'Her own short series, 2024'],
  ]],
  ['LinkedIn', '80 posts', [
    ['Shelley Walters on LinkedIn', 'Her own posts, 2024 to 2026'],
  ]],
  ['Website', '75 pages', [
    ['thesalescounsel.online and shelleywalters.com', 'Courses, programmes, keynotes and blog'],
  ]],
]

/* Sources for Aishwarya: her own posts and videos, and only her lines in podcasts. Maven pages co-written with Kiriti Badam are left out. */
AISHWARYA_REGANTI.sourceSummary = '27 YouTube videos · 208 LinkedIn posts · 11 posts on X'
AISHWARYA_REGANTI.sources = [
  ['YouTube', '27 videos · 23 solo, 4 podcasts', [
    ['Is RAG Dead? How Top Companies Build in 2026 Explained', 'Solo video'],
    ['The Most Important Skill for AI Engineers: Evals Explained', 'Solo video'],
    ['Stop Building AI Like Traditional Software', 'Talk'],
    ['Becoming an AI Engineer in 2026', 'Podcast · her own lines only'],
  ]],
  ['LinkedIn', '208 posts · May to Nov 2026', [
    ['A humble request to aspiring AI engineers', 'Nov 2026'],
    ['How do you slash token costs by up to 70%', 'Oct 2026'],
  ]],
  ['X', '11 posts', [['@aish_reganti', 'Her own posts']]],
]

AISHWARYA_REGANTI.sourceSummary = '27 videos and podcasts · 208 LinkedIn posts · 11 posts on X · 10 course pages'
AISHWARYA_REGANTI.sources = [
  ['YouTube', '27 videos and podcasts', [
    ['Why most AI products fail', 'Lenny’s Podcast, 2026'],
    ['Generative AI in the Real World', 'O’Reilly interview, 2026'],
    ['The Most Important Skill for AI Engineers: Evals Explained', 'Her own channel, 2026'],
    ['CI/CD Fails for AI & How CC/CD Fixes It', 'Conference talk, 2025'],
    ['Is Learning to Code Still Worth It in 2026?', 'Her own channel, 2026'],
  ]],
  ['LinkedIn', '208 posts', [
    ['Aishwarya Reganti on LinkedIn', 'Her own posts, May to November 2026'],
  ]],
  ['X', '11 posts', [
    ['@aish_reganti', 'Her own posts'],
  ]],
  ['Website', '10 pages', [
    ['maven.com/aishwarya-kiriti', 'Course pages and profile'],
  ]],
]

COLLY_GRAHAM.sourceSummary = '31 videos and interviews · 345 LinkedIn posts · 29 website pages'
COLLY_GRAHAM.sources = [
  ['YouTube', '26 videos on his channel and 5 guest interviews', [
    ['Colly Graham talks to Patrick Tinney', 'Interview, 2020'],
    ['From Homeless to Sales Expert', 'Build and Balance interview, 2021'],
    ['Top Sales Tips with Colly Graham', 'Business Conversations, 2022'],
    ['Elevating Sales Potential in the Changing Face of Sales', 'Success Vitamin podcast, 2024'],
    ['Why Do We Trust Influencers Over Experts?', 'Global Business Networking panel, 2026'],
  ]],
  ['LinkedIn', '345 posts', [
    ['Colly Graham on LinkedIn', 'His own posts and newsletters, December 2024 to November 2026'],
  ]],
  ['Website', '29 pages', [
    ['collygraham.com and salesxcellence.com', 'Keynotes, books, programmes and approach'],
  ]],
]

ERICA_SCARLETT.sourceSummary = '11 LinkedIn posts · LinkedIn profile'
ERICA_SCARLETT.sources = [
  ['LinkedIn', '11 posts', [
    ['Erica Scarlett on LinkedIn', 'Her own posts, September 2025 to July 2026, about public speaking, presence and confidence'],
  ]],
]

NANDY_MANON.sourceSummary = '12 LinkedIn posts · LinkedIn profile'
NANDY_MANON.sources = [
  ['LinkedIn', '12 posts', [
    ['Nandy Mañón on LinkedIn', 'Her own posts, August 2024 to April 2026, about facilitating and coaching'],
  ]],
]

ALBANDERY_ALASHI.sourceSummary = '46 LinkedIn posts · 42 Estedama posts · 56 website pages'
ALBANDERY_ALASHI.sources = [
  ['LinkedIn', '46 posts', [
    ['Albandery Alashi on LinkedIn', 'Her own posts, 2020 to November 2026, mostly in Arabic'],
  ]],
  ['LinkedIn', '42 company posts', [
    ['Estedama Solutions Center on LinkedIn', 'The centre’s own posts'],
  ]],
  ['Website', '56 pages', [
    ['elstedamasolutions.com', 'Estedama’s programmes and approach, in Arabic'],
  ]],
]


WERNER_HESS.sourceSummary = '2 books · 15 of his papers · 32 Carpedia documents and web pages'
ROB_SNOEIJEN.sourceSummary = '14 LinkedIn posts · 90 website pages and book excerpts · 7 videos'
ROB_SNOEIJEN.sources = [
  ['Book', 'Sales-ABC (2022)', [
    ['Sales-ABC: van acquisitie tot zakendoen', 'Book excerpt (table of contents, persuasion chapter, index), Dutch'],
  ]],
  ['Website', '90 pages', [
    ['salestopics.nl', 'Trainings, coaching, consultancy and the online sales training outline, Dutch'],
    ['sales-abc.com and salessnacks.com', 'His book and his weekly microlearnings'],
  ]],
  ['LinkedIn', '14 posts', [
    ['Rob Snoeijen on LinkedIn', 'His own posts, January 2025 to November 2026, Dutch'],
  ]],
  ['Video', '5 YouTube videos and 2 interviews', [
    ['SalesTopics online sales training: introduction', 'YouTube, 2014'],
    ['From training to lasting impact', 'Interview with Douglas Huissen, 2025'],
  ]],
]

YANN_THEPAUT.sourceSummary = '186 LinkedIn posts · 15 recommendations · 7 website pages · 2 interviews'
YANN_THEPAUT.sources = [
  ['LinkedIn', '186 posts, his profile and 15 recommendations', [
    ['Yann Thepaut on LinkedIn', 'His own posts, 2020 to 2026, and his About'],
    ['LinkedIn recommendations', '15 recommendations from colleagues and clients, 2008 to 2026'],
  ]],
  ['Website', '7 pages', [
    ['icareconsultancy.netlify.app', 'His current iCARe site: home and services (2026)'],
    ['icare-consultancy.com', 'iCARe services, team and values (archived copy, 2024)'],
  ]],
  ['Video', '2 interviews', [
    ['Range Rover Evoque launch in Tunisia', 'Interview in French, 2019'],
    ['Jaguar Land Rover launch in Tunisia', 'Interview in French, 2013'],
  ]],
]

JOHNNY_DANIELE.sourceSummary = '533 YouTube videos and podcast episodes · 1,000+ LinkedIn posts'
JOHNNY_DANIELE.sources = [
  ['YouTube', '533 videos', [
    ['Daniele Ponzo on YouTube', 'His channel, including The Non-Native Leader podcast'],
    ['English for IT Professionals', 'Live stream with Anna Aleksenko, Nov 2024'],
    ['English for Tech Professionals', 'His Bologna talk on the H.A.C.K. framework, 2026'],
  ]],
  ['LinkedIn', '1,000+ posts', [
    ['Daniele Ponzo on LinkedIn', 'His own posts, 2023 to 2026'],
  ]],
]

SASCHA_WINTER.sourceSummary = '284 LinkedIn posts · 14 videos and interviews · 3 website pages'
SASCHA_WINTER.sources = [
  ['LinkedIn', '284 posts', [
    ['Sascha Winter on LinkedIn', 'His own posts, 2020 to 2026'],
  ]],
  ['Video', '14 videos and interviews', [
    ['My Inner Confidence', 'His YouTube channel, 13 videos, 2025 to 2026'],
    ['Dubai Eye 103.8', 'Radio interview, 2012'],
  ]],
  ['Website', '3 pages', [
    ['tippstraining.com', 'TIPPS: Training In Presentations & Public Speaking'],
    ['TIPPS Academy', 'His expert profile'],
  ]],
]

CECILIA_PELLET_MANY.sourceSummary = '322 LinkedIn posts · 5 videos · 19 website pages'
CECILIA_PELLET_MANY.sources = [
  ['LinkedIn', '322 posts', [
    ['Cécilia Pellet-Many on LinkedIn', 'Her own posts about her work, 2018 to 2026, mostly in French'],
  ]],
  ['Video', '5 videos', [
    ['TEDx Annecy', 'Vos oreilles sont racistes (Your ears are racist), 2020'],
    ['CCI Geneva', 'Interview, 2022'],
    ['LinkedIn videos', '3 short clips of her teaching and presenting The Speakathon'],
  ]],
  ['Website', '19 pages', [
    ['hackcent.ch', 'Hackcent: business English, accent reduction, presentations and public speaking'],
  ]],
]

DOUGLAS_HANNAH.sourceSummary = '66 course lectures · 2 talks and interviews · 36 LinkedIn posts · 14 PDFs'
DOUGLAS_HANNAH.sources = [
  ['Video', '66 course lectures', [
    ['Entrepreneurship I: Laying the Foundation', 'MBA 553 lectures, Gies College of Business, 34 videos, 2026'],
    ['Entrepreneurship II: Preparing for Launch', 'MBA 553 lectures, Gies College of Business, 32 videos, 2026'],
  ]],
  ['Talks and interviews', '2 videos', [
    ['TEDxBU', 'Stepping Up in a World on Fire, 2026'],
    ['Business Talk podcast', 'Beyond Prototypes: Rethinking Innovation in Complex Ecosystems, 2025'],
  ]],
  ['LinkedIn', '36 posts', [
    ['Douglas Hannah on LinkedIn', 'His own posts, 2024 to 2026'],
  ]],
  ['PDFs', '14 documents', [
    ['douglashannah.com', 'Course syllabus and plan for Ideas to Impact, class exercises, research papers and his CV'],
  ]],
]

WERNER_HESS.sourceSummary = '2 books · 14 papers · 29 Carpedia documents · 2 playbooks he shared'
WERNER_HESS.sources = [
  ['Books', '2 books', [
    ['The A-Z of Sales Success', 'Handbook of 45 sales subjects, 2015'],
    ['The Science of Selling', 'Chapter 4: Relationship Centered Selling, 2012'],
  ]],
  ['Papers', '14 papers', [
    ['carpedia.co.za', 'His papers on sales effectiveness, sales processes, coaching, CRM, telesales and selling in a downturn'],
  ]],
  ['Carpedia', '29 documents', [
    ['Carpedia Consulting', 'Workshops, case studies, white papers and the company site'],
  ]],
  ['Book sites', '4 pages', [
    ['thescienceofselling.co.za and atozofsales.com', 'Archived pages about his books'],
  ]],
  ['Playbooks', '2 documents he shared', [
    ['The Catalyst Coach Playbook', 'A field guide to relationship-centered sales leadership'],
    ['The Relationship Centered Selling Playbook', 'From transactional tactics to lifetime value'],
  ]],
]

NEIL_RUITERS.sourceSummary = '103 LinkedIn posts · 4 coaching videos · his website'
NEIL_RUITERS.sources = [
  ['LinkedIn', '103 posts', [
    ['linkedin.com/in/neil-ruiters', 'His posts on communication, leadership conversations, C.O.N.N.E.C.T. and public speaking, 2019 to 2026'],
  ]],
  ['Video', '4 coaching videos', [
    ['LinkedIn', 'Short coaching clips: generations at work, the Inside-Out approach, purpose before preparation, pauses'],
  ]],
  ['Website', '1 page', [
    ['thevocalite.co.za', 'The Vocalite Framework, the Inside-Out approach, coaching, workshops and keynotes'],
  ]],
]

RITA_BERRADA.sourceSummary = '142 LinkedIn posts · 2 videos · in French'
RITA_BERRADA.sources = [
  ['LinkedIn', '142 posts', [
    ['linkedin.com/in/rita-berrada-prise-de-parole', 'Her posts on public speaking, stage fright, preparing a talk, interviews and speaking up in meetings, 2021 to 2026 (French)'],
  ]],
  ['Video', '2 videos', [
    ['LinkedIn', 'Her introduction and an excerpt of a webinar on managing stress before speaking (French)'],
  ]],
]

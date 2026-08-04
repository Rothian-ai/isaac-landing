/**
 * Front-end simulation of Isaac's generation pipeline.
 * No network, no model — a deterministic synthesiser that mirrors the shape of
 * the real output: inferred strategy, a story-planned arc, platform variants,
 * a schedule and a forecast.
 */

export interface SynthField {
  label: string
  value: string
  confidence: number
}

export interface SynthPost {
  order: number
  role: string
  hook: 'statistic' | 'question' | 'bold_claim' | 'story'
  postType: 'educational' | 'promotional' | 'engagement' | 'storytelling'
  cta: 'save' | 'comment' | 'click' | 'buy' | 'share'
  theme: string
  caption: string
  hashtags: string[]
  imagePrompt: string
  day: string
  time: string
  platforms: string[]
  quality: number
  thumb: string
}

export interface SynthResult {
  campaignName: string
  strategy: SynthField[]
  arc: string
  posts: SynthPost[]
  variants: { platform: string; caption: string; hashtags: string[]; note: string }[]
  forecast: { label: string; value: string; delta: string }[]
}

export const SEED_IDEAS = [
  'Launch our new skincare line',
  'Get more demo bookings from LinkedIn',
  'Reposition us as the premium option',
  'Fill our winter workshop schedule',
]

const ROLE_ARC = [
  'awareness',
  'education',
  'social_proof',
  'engagement',
  'conversion',
  'retention',
] as const

const HOOKS: SynthPost['hook'][] = [
  'bold_claim',
  'statistic',
  'question',
  'story',
  'question',
  'statistic',
]
const TYPES: SynthPost['postType'][] = [
  'storytelling',
  'educational',
  'engagement',
  'educational',
  'promotional',
  'engagement',
]
const CTAS: SynthPost['cta'][] = ['save', 'comment', 'share', 'save', 'buy', 'comment']
const DAYS = ['Mon 04', 'Wed 06', 'Fri 08', 'Mon 11', 'Wed 13', 'Fri 15']
const TIMES = ['09:15', '12:30', '17:45', '09:15', '11:00', '18:20']

interface Flavour {
  key: string
  match: RegExp
  type: string
  goals: string
  audience: string
  tone: string
  offer: string
  cta: string
  arc: string
  themes: string[]
  captions: string[]
  tags: string[][]
  visual: string
  platforms: string[][]
}

const FLAVOURS: Flavour[] = [
  {
    key: 'launch',
    match: /launch|new (product|line|range|collection)|drop|release|introduc/i,
    type: 'Product launch',
    goals: 'Awareness · Consideration · First purchase',
    audience: 'Existing followers ready to buy, plus a cold interest audience',
    tone: 'Confident, warm, specific — proof before promise',
    offer: 'Founding-batch pricing for the first two weeks',
    cta: 'Shop the launch',
    arc: 'Tease the problem, reveal the product, prove it works, then convert on momentum.',
    themes: [
      'The gap nobody fixed',
      'How we built it',
      'What early testers said',
      'Ask us anything',
      'It is live',
      'The first week, in numbers',
    ],
    captions: [
      'We spent eleven months on a problem most people had stopped noticing. Here is what we found.',
      'Three decisions shaped this product. Two of them made it more expensive to make. We kept them anyway.',
      'We handed it to forty people before we handed it to anyone else. Their notes changed the final formula twice.',
      'You have been asking the same question all week, so let us answer it properly — in the comments, all day.',
      'It is live. Founding-batch pricing holds for fourteen days, then it does not.',
      'Week one is in. Here is exactly what happened, including the part we did not plan for.',
    ],
    tags: [
      ['#newlaunch', '#behindthebrand', '#madewell'],
      ['#productdesign', '#craftsmanship', '#slowmade'],
      ['#realreviews', '#testedfirst', '#community'],
      ['#askusanything', '#comments', '#openbook'],
      ['#launchday', '#availablenow', '#foundingbatch'],
      ['#weekone', '#transparency', '#numbers'],
    ],
    visual:
      'Editorial product still on a soft gradient ground, single raking light, shallow depth of field',
    platforms: [
      ['instagram', 'facebook'],
      ['instagram', 'linkedin'],
      ['instagram', 'tiktok'],
      ['threads', 'instagram'],
      ['instagram', 'facebook', 'pinterest'],
      ['linkedin', 'twitter'],
    ],
  },
  {
    key: 'demand',
    match: /demo|lead|pipeline|booking|sales|b2b|saas|enterprise|meeting/i,
    type: 'Demand generation',
    goals: 'Qualified pipeline · Category authority · Booked meetings',
    audience: 'Operators and heads of function evaluating a change this quarter',
    tone: 'Direct, evidence-led, no adjectives doing the work of data',
    offer: 'A 20-minute working session, not a pitch',
    cta: 'Book a working session',
    arc: 'Name the expensive problem, quantify it, show the mechanism, then invite a conversation.',
    themes: [
      'The cost nobody line-items',
      'How the math actually works',
      'A customer walks through it',
      'The objection we hear most',
      'Book the session',
      'What we learned this quarter',
    ],
    captions: [
      'The most expensive line in your budget is the one nobody writes down. We went looking for it.',
      'Here is the arithmetic, unrounded. If it does not hold for your team, the rest of this does not matter.',
      'Six months in, one team walked us through what changed. We recorded it without edits.',
      '"We already have a process for this." Fair. Here is where that process usually breaks.',
      'Twenty minutes, your numbers, no deck. If it is not useful in the first ten, we stop.',
      'Four things we got wrong this quarter, and what we changed because of them.',
    ],
    tags: [
      ['#operations', '#efficiency'],
      ['#data', '#benchmarks'],
      ['#casestudy', '#customerstory'],
      ['#objections', '#realtalk'],
      ['#booknow'],
      ['#quarterlyreview', '#lessons'],
    ],
    visual:
      'Clean data-forward composition, restrained palette, generous negative space, single accent colour',
    platforms: [
      ['linkedin', 'twitter'],
      ['linkedin'],
      ['linkedin', 'youtube'],
      ['linkedin', 'twitter'],
      ['linkedin', 'facebook'],
      ['linkedin', 'threads'],
    ],
  },
  {
    key: 'reposition',
    match: /reposition|premium|rebrand|upmarket|luxur|positioning|perception/i,
    type: 'Brand awareness',
    goals: 'Perception shift · Premium recall · Considered demand',
    audience: 'Buyers who already know you but have you filed under the wrong shelf',
    tone: 'Assured, unhurried, quietly precise',
    offer: 'Invitation to the new collection preview',
    cta: 'See the new standard',
    arc: 'Establish the standard, show the work behind it, let others confirm it, then invite.',
    themes: [
      'A standard, stated plainly',
      'What changed in the making',
      'The details you only notice later',
      'In their words',
      'The preview',
      'Where we go next',
    ],
    captions: [
      'We stopped competing on price in March. Here is what we chose to compete on instead.',
      'Same product, different process. The difference costs us more and shows up in year three.',
      'Nobody buys for the stitching. Everybody notices it eventually.',
      'We asked twelve long-term customers one question. The answers were more specific than our own copy.',
      'The preview opens Thursday. Small room, real conversation, no queue.',
      'This is the first of four. The other three follow the same rule.',
    ],
    tags: [
      ['#standards', '#craft'],
      ['#process', '#madeslowly'],
      ['#details', '#design'],
      ['#customervoices'],
      ['#preview', '#invitation'],
      ['#whatsnext'],
    ],
    visual:
      'Low-key editorial photography, warm neutral palette, architectural framing, matte finish',
    platforms: [
      ['instagram', 'linkedin'],
      ['instagram', 'pinterest'],
      ['instagram'],
      ['linkedin', 'facebook'],
      ['instagram', 'threads'],
      ['linkedin'],
    ],
  },
  {
    key: 'event',
    match: /workshop|event|webinar|class|course|schedule|seat|ticket|season|winter|summer/i,
    type: 'Seasonal',
    goals: 'Registrations · Local reach · Waitlist growth',
    audience: 'Repeat attendees plus a warm local audience within reach',
    tone: 'Friendly, concrete, quietly urgent',
    offer: 'Early registration closes when the room fills',
    cta: 'Save your seat',
    arc: 'Open the season, teach something free, show the room, then close on scarcity.',
    themes: [
      'The season opens',
      'One thing you can use today',
      'Inside the room',
      'Who it is for',
      'Seats remaining',
      'What people took away',
    ],
    captions: [
      'Dates are set. Six sessions, one room, twenty seats each. Here is the whole calendar.',
      'You do not need to attend to use this one. Three minutes, one technique, no signup.',
      'This is what the room actually looks like at 10am on a Saturday. No staging.',
      'If you have tried this twice and stopped twice, this session was written for you.',
      'Four seats left across the season. When they are gone the waitlist opens.',
      'We asked everyone the same question on the way out. Here are the answers, unedited.',
    ],
    tags: [
      ['#workshop', '#dates'],
      ['#howto', '#freeresource'],
      ['#behindthescenes'],
      ['#beginnerfriendly'],
      ['#lastseats'],
      ['#feedback', '#community'],
    ],
    visual:
      'Warm documentary photography, natural window light, hands and materials in frame, no stock feel',
    platforms: [
      ['instagram', 'facebook', 'google_business'],
      ['instagram', 'tiktok'],
      ['instagram', 'tiktok'],
      ['facebook', 'threads'],
      ['instagram', 'facebook'],
      ['instagram', 'linkedin'],
    ],
  },
]

const DEFAULT_FLAVOUR: Flavour = {
  key: 'default',
  match: /.*/,
  type: 'Engagement',
  goals: 'Reach · Relevance · Repeat attention',
  audience: 'The people already close to your brand, plus their nearest lookalikes',
  tone: 'Current, clear, human — expertise without jargon',
  offer: 'A reason to come back next week',
  cta: 'Follow along',
  arc: 'Earn attention, deliver something useful, invite a response, then compound it.',
  themes: [
    'The opening idea',
    'The useful part',
    'Proof it holds',
    'Your turn',
    'The offer',
    'What we learned',
  ],
  captions: [
    'Start with the thing everyone assumes is settled. It usually is not.',
    'One idea, explained properly, beats five explained quickly. Here is the one.',
    'We ran it for six weeks before we wrote about it. These are the results.',
    'We would rather read your version of this than write another of ours.',
    'If this has been useful, here is the next step — no pressure either way.',
    'Six weeks, four surprises. Writing them down so we do not forget.',
  ],
  tags: [
    ['#strategy'],
    ['#howto', '#practical'],
    ['#results'],
    ['#community', '#yourturn'],
    ['#nextstep'],
    ['#lessonslearned'],
  ],
  visual:
    'Modern editorial composition, soft directional light, brand palette, generous negative space',
  platforms: [
    ['instagram', 'linkedin'],
    ['linkedin', 'twitter'],
    ['instagram', 'facebook'],
    ['threads', 'instagram'],
    ['instagram', 'facebook'],
    ['linkedin'],
  ],
}

function pickFlavour(idea: string): Flavour {
  return FLAVOURS.find((f) => f.match.test(idea)) ?? DEFAULT_FLAVOUR
}

function titleCase(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((w, i) => (i === 0 || w.length > 3 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ')
}

function nameFor(idea: string, flavour: Flavour): string {
  const cleaned = idea.replace(/^(launch|get|make|help|start|create|run|plan)\s+/i, '')
  const base = titleCase(cleaned).slice(0, 42)
  const suffix: Record<string, string> = {
    launch: 'Launch Arc',
    demand: 'Pipeline Sprint',
    reposition: 'Standard Shift',
    event: 'Season Push',
    default: 'Momentum Series',
  }
  return `${base || 'Untitled Idea'} — ${suffix[flavour.key]}`
}

export function synthesize(rawIdea: string): SynthResult {
  const idea = rawIdea.trim() || SEED_IDEAS[0]
  const f = pickFlavour(idea)

  const posts: SynthPost[] = ROLE_ARC.map((role, i) => ({
    order: i + 1,
    role,
    hook: HOOKS[i],
    postType: TYPES[i],
    cta: CTAS[i],
    theme: f.themes[i],
    caption: f.captions[i],
    hashtags: f.tags[i],
    imagePrompt: `${f.visual} — ${f.themes[i].toLowerCase()}`,
    day: DAYS[i],
    time: TIMES[i],
    platforms: f.platforms[i],
    quality: 82 + ((i * 13) % 15),
    thumb: `/mockups/post-0${(i % 9) + 1}.svg`,
  }))

  const variants = [
    {
      platform: 'instagram',
      caption: f.captions[0],
      hashtags: f.tags[0],
      note: 'Visual-first hook, 5–10 tags, save-oriented CTA',
    },
    {
      platform: 'linkedin',
      caption: f.captions[1],
      hashtags: f.tags[1].slice(0, 3),
      note: 'Insight opener, 3–5 tags, comment-oriented CTA',
    },
    {
      platform: 'twitter',
      caption: f.captions[2].slice(0, 180),
      hashtags: f.tags[2].slice(0, 1),
      note: 'Under 280 characters, one claim, no preamble',
    },
    {
      platform: 'tiktok',
      caption: f.captions[3].slice(0, 120),
      hashtags: f.tags[3],
      note: 'Native voice, first-second payoff, 4–6 tags',
    },
  ]

  return {
    campaignName: nameFor(idea, f),
    arc: f.arc,
    strategy: [
      { label: 'Campaign type', value: f.type, confidence: 0.94 },
      { label: 'Goals', value: f.goals, confidence: 0.89 },
      { label: 'Target audience', value: f.audience, confidence: 0.86 },
      { label: 'Tone of voice', value: f.tone, confidence: 0.91 },
      { label: 'Offer', value: f.offer, confidence: 0.78 },
      { label: 'Call to action', value: f.cta, confidence: 0.93 },
    ],
    posts,
    variants,
    forecast: [
      { label: 'Projected reach', value: '48.2K', delta: '+18.4%' },
      { label: 'Engagement rate', value: '5.7%', delta: '+1.2pt' },
      { label: 'Best window', value: 'Wed 12:30', delta: 'from 90d history' },
      { label: 'Strongest variant', value: 'Variant B', delta: 'score 21.4' },
    ],
  }
}

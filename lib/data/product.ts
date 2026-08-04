/** Mock product data shaped after the real platform's schemas. */

// ---------------------------------------------------------------- Brand DNA
export interface BrandDnaField {
  id: string
  label: string
  value: string
  confidence: number
  evidence: string
}

export const BRAND_DNA: BrandDnaField[] = [
  {
    id: 'mission',
    label: 'Mission',
    value: 'Make considered skincare accessible without diluting the formulation.',
    confidence: 0.92,
    evidence: '/about · 4 corroborating pages',
  },
  {
    id: 'positioning',
    label: 'Positioning',
    value: 'Clinical-grade actives, sold with the honesty of an independent lab.',
    confidence: 0.87,
    evidence: '/science · /faq',
  },
  {
    id: 'valueProposition',
    label: 'Value proposition',
    value: 'Full-strength actives at a price that survives a subscription.',
    confidence: 0.84,
    evidence: '/products · homepage hero',
  },
  {
    id: 'tone',
    label: 'Tone',
    value: 'Warm-technical — plain language over claims',
    confidence: 0.9,
    evidence: '38 sampled sentences',
  },
  {
    id: 'brandArchetype',
    label: 'Archetype',
    value: 'Sage',
    confidence: 0.81,
    evidence: 'Explanatory voice, evidence framing',
  },
  {
    id: 'targetAudience',
    label: 'Target audience',
    value: 'Ingredient-literate buyers, 26–45, repeat purchasers',
    confidence: 0.79,
    evidence: '/reviews · /journal',
  },
]

export const BRAND_PERSONALITY = [
  'Precise',
  'Unhurried',
  'Evidence-led',
  'Generous',
  'Understated',
]

export const BRAND_PALETTE = ['#1d2b3a', '#6366f1', '#c7d2fe', '#f5f2ec', '#8b7355']

// ------------------------------------------------------------------ Workflow
export interface StageDef {
  id: string
  label: string
  hint: string
}

/** Lightweight profile — personal workspaces and fast-moving teams. */
export const LIGHTWEIGHT_STAGES: StageDef[] = [
  { id: 'draft', label: 'Draft', hint: 'Generate content and media' },
  { id: 'review', label: 'Review', hint: 'Refine before scheduling' },
  { id: 'scheduled', label: 'Scheduled', hint: 'Queued for delivery' },
  { id: 'live', label: 'Live', hint: 'Published and measuring' },
]

/** Collaborative profile — organisations with separation of duties. */
export const COLLABORATIVE_STAGES: StageDef[] = [
  { id: 'user_research', label: 'User Research', hint: 'Audience and signal gathering' },
  { id: 'discovery', label: 'Campaign strategy', hint: 'Narrative and arc locked' },
  { id: 'private_alpha', label: 'Private Alpha', hint: 'Content + visual substages' },
  { id: 'public_alpha', label: 'Public Alpha', hint: 'External reviewers comment' },
  { id: 'private_beta', label: 'Private Beta', hint: 'Requested changes applied' },
  { id: 'final_approval', label: 'Public Beta', hint: 'Final review and scheduling' },
  { id: 'live', label: 'Live', hint: 'Published across channels' },
]

// ------------------------------------------------------------------ Campaigns
export interface MockCampaign {
  id: string
  name: string
  stage: string
  stageLabel: string
  status: 'active' | 'waiting' | 'needs_changes' | 'attention_required'
  posts: number
  approved: number
  channels: string[]
  owner: string
  avatar: string
  accent: string
  progress: number
}

export const CAMPAIGNS: MockCampaign[] = [
  {
    id: 'c1',
    name: 'Barrier Serum — Launch Arc',
    stage: 'private_alpha',
    stageLabel: 'Private Alpha',
    status: 'active',
    posts: 12,
    approved: 7,
    channels: ['instagram', 'tiktok', 'facebook'],
    owner: 'Mara Reyes',
    avatar: '/images/avatars/mr.svg',
    accent: '#818cf8',
    progress: 58,
  },
  {
    id: 'c2',
    name: 'Ingredient Literacy Series',
    stage: 'public_alpha',
    stageLabel: 'Public Alpha',
    status: 'waiting',
    posts: 8,
    approved: 8,
    channels: ['linkedin', 'threads'],
    owner: 'Daniel Kaur',
    avatar: '/images/avatars/dk.svg',
    accent: '#60a5fa',
    progress: 74,
  },
  {
    id: 'c3',
    name: 'Winter Refill Programme',
    stage: 'final_approval',
    stageLabel: 'Public Beta',
    status: 'active',
    posts: 6,
    approved: 6,
    channels: ['instagram', 'facebook', 'pinterest'],
    owner: 'Alex Lindqvist',
    avatar: '/images/avatars/al.svg',
    accent: '#34d399',
    progress: 91,
  },
  {
    id: 'c4',
    name: 'Founder Notes — Q3',
    stage: 'private_beta',
    stageLabel: 'Private Beta',
    status: 'needs_changes',
    posts: 9,
    approved: 4,
    channels: ['linkedin', 'twitter'],
    owner: 'Sofia Vidal',
    avatar: '/images/avatars/sv.svg',
    accent: '#fbbf24',
    progress: 44,
  },
]

// ------------------------------------------------------------------ Analytics
export const KPIS = [
  { id: 'reach', label: 'Reach', value: '412.8K', delta: '+22.4%', positive: true },
  {
    id: 'engagements',
    label: 'Engagements',
    value: '23,914',
    delta: '+16.1%',
    positive: true,
  },
  { id: 'shares', label: 'Shares', value: '4,206', delta: '+9.7%', positive: true },
  { id: 'rate', label: 'Engagement rate', value: '5.79%', delta: '+0.8pt', positive: true },
]

/** 12 weeks of reach / engagement, used by the analytics mockup chart. */
export const SERIES: { week: string; reach: number; engagements: number }[] = [
  { week: 'W1', reach: 18400, engagements: 780 },
  { week: 'W2', reach: 21100, engagements: 962 },
  { week: 'W3', reach: 19800, engagements: 905 },
  { week: 'W4', reach: 26300, engagements: 1340 },
  { week: 'W5', reach: 24900, engagements: 1288 },
  { week: 'W6', reach: 31200, engagements: 1712 },
  { week: 'W7', reach: 35800, engagements: 2044 },
  { week: 'W8', reach: 33100, engagements: 1930 },
  { week: 'W9', reach: 41600, engagements: 2486 },
  { week: 'W10', reach: 46200, engagements: 2871 },
  { week: 'W11', reach: 44800, engagements: 2790 },
  { week: 'W12', reach: 53400, engagements: 3406 },
]

export const PLATFORM_MIX = [
  { platform: 'instagram', label: 'Instagram', share: 34, color: '#a855f7' },
  { platform: 'linkedin', label: 'LinkedIn', share: 26, color: '#38bdf8' },
  { platform: 'tiktok', label: 'TikTok', share: 18, color: '#f472b6' },
  { platform: 'facebook', label: 'Facebook', share: 13, color: '#6366f1' },
  { platform: 'twitter', label: 'X', share: 9, color: '#22d3ee' },
]

export interface Suggestion {
  type: 'scale' | 'regenerate' | 'improve_cta' | 'collect_more_data'
  label: string
  priority: 'high' | 'medium' | 'low'
  reason: string
  confidence: number
}

/** Shaped exactly like the optimisation engine's ranked output. */
export const SUGGESTIONS: Suggestion[] = [
  {
    type: 'scale',
    label: 'Scale variant B',
    priority: 'high',
    reason: 'Variant B leads with average score 21.4 across 9 posts.',
    confidence: 0.82,
  },
  {
    type: 'regenerate',
    label: 'Regenerate post 04',
    priority: 'high',
    reason: 'Low score (5.8) with sufficient reach (2,140).',
    confidence: 0.8,
  },
  {
    type: 'improve_cta',
    label: 'Sharpen the CTA on variant D',
    priority: 'medium',
    reason: 'Variant D trails the leader by 6.10 points.',
    confidence: 0.7,
  },
  {
    type: 'collect_more_data',
    label: 'Hold post 09',
    priority: 'low',
    reason: 'Reach is low (78) — collect more data before optimising.',
    confidence: 0.5,
  },
]

// ------------------------------------------------------------------ Approvals
export interface ApprovalItem {
  id: string
  campaign: string
  post: string
  reviewer: string
  avatar: string
  decision: 'approved' | 'changes_requested' | 'pending'
  note: string
  when: string
  external: boolean
}

export const APPROVALS: ApprovalItem[] = [
  {
    id: 'a1',
    campaign: 'Barrier Serum — Launch Arc',
    post: 'Post 03 · Social proof',
    reviewer: 'Nadia Prieto',
    avatar: '/images/avatars/np.svg',
    decision: 'approved',
    note: 'Claim language matches the lab sheet. Good to go.',
    when: '12m ago',
    external: true,
  },
  {
    id: 'a2',
    campaign: 'Barrier Serum — Launch Arc',
    post: 'Post 05 · Conversion',
    reviewer: 'Jonah Tate',
    avatar: '/images/avatars/jt.svg',
    decision: 'changes_requested',
    note: 'Drop "clinically proven" — we can say "clinically tested".',
    when: '48m ago',
    external: true,
  },
  {
    id: 'a3',
    campaign: 'Winter Refill Programme',
    post: 'Post 02 · Education',
    reviewer: 'Alex Lindqvist',
    avatar: '/images/avatars/al.svg',
    decision: 'approved',
    note: 'Schedule against the Wed 12:30 window.',
    when: '2h ago',
    external: false,
  },
  {
    id: 'a4',
    campaign: 'Founder Notes — Q3',
    post: 'Post 07 · Engagement',
    reviewer: 'Sofia Vidal',
    avatar: '/images/avatars/sv.svg',
    decision: 'pending',
    note: 'Awaiting approver — separation of duties holds.',
    when: 'now',
    external: false,
  },
]

// ------------------------------------------------------------------ Testimonials
export const TESTIMONIALS = [
  {
    quote:
      'We stopped briefing. Isaac reads the brand better than the deck we used to send agencies, and the first draft is now the third draft.',
    name: 'Mara Reyes',
    role: 'Head of Brand, Northwind Labs',
    avatar: '/images/avatars/mr.svg',
    metric: '4.1× output',
    metricLabel: 'per marketer, per month',
  },
  {
    quote:
      'The approval trail is the part our legal team actually cares about. External reviewers, scoped links, nothing leaving the workflow.',
    name: 'Daniel Kaur',
    role: 'VP Marketing, Cobalt Health',
    avatar: '/images/avatars/dk.svg',
    metric: '9 days → 2',
    metricLabel: 'campaign approval cycle',
  },
  {
    quote:
      'It came back after two weeks and told us which variant to scale and which post to regenerate. That is the whole product, really.',
    name: 'Alex Lindqvist',
    role: 'Growth Lead, Solstice',
    avatar: '/images/avatars/al.svg',
    metric: '+38%',
    metricLabel: 'engagement rate, 90 days',
  },
  {
    quote:
      'Fourteen destinations from one calendar. Our TikTok copy no longer reads like LinkedIn copy with the suit taken off.',
    name: 'Sofia Vidal',
    role: 'Social Director, Aperture',
    avatar: '/images/avatars/sv.svg',
    metric: '14 channels',
    metricLabel: 'from a single campaign',
  },
]

// ------------------------------------------------------------------ Pricing
/**
 * ⚠️ THE ONLY UNVERIFIED NUMBERS ON THIS PAGE — set these before launch.
 *
 * Plan names and every quota below are real: they come straight from the
 * platform's `PLANS` map in lib/rate-limiting/campaign-creation.ts
 * (daily / monthly campaign limits, posts-per-campaign cap, monthly AI spend
 * ceiling). What the platform does NOT define anywhere is what a customer pays
 * — there is no billing, no Stripe, no price column. These figures are
 * placeholders chosen to look plausible next to the AI cost ceilings.
 */
export const PLACEHOLDER_PRICES = {
  free: '€0',
  starter: '€29',
  professional: '€99',
  enterprise: 'Custom',
} as const

export interface PricingTier {
  id: string
  name: string
  price: string
  cadence: string
  blurb: string
  /** Verbatim from the platform's plan quotas. */
  quotas: { label: string; value: string }[]
  features: string[]
  cta: string
  featured: boolean
}

export const PRICING: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: PLACEHOLDER_PRICES.free,
    cadence: 'for individuals',
    blurb: 'A personal workspace with the whole generation pipeline in it.',
    quotas: [
      { label: 'Campaigns', value: '2 / day · 10 / month' },
      { label: 'Posts per campaign', value: 'up to 10' },
    ],
    features: [
      'Brand DNA from a website scan',
      'Lightweight workflow',
      'Editorial calendar',
      'Native publishing',
    ],
    cta: 'Start free',
    featured: false,
  },
  {
    id: 'starter',
    name: 'Starter',
    price: PLACEHOLDER_PRICES.starter,
    cadence: 'per workspace / month',
    blurb: 'For one marketer running a steady drumbeat across a few channels.',
    quotas: [
      { label: 'Campaigns', value: '10 / day · 100 / month' },
      { label: 'Posts per campaign', value: 'up to 20' },
    ],
    features: [
      'AI image and carousel generation',
      'All 14 publishing destinations',
      'External reviewer links',
      'Analytics sync',
    ],
    cta: 'Start free trial',
    featured: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: PLACEHOLDER_PRICES.professional,
    cadence: 'per workspace / month',
    blurb: 'For teams who need approvals, roles and a trail behind every post.',
    quotas: [
      { label: 'Campaigns', value: '50 / day · 500 / month' },
      { label: 'Posts per campaign', value: 'up to 30' },
    ],
    features: [
      'Collaborative workflow + role gates',
      'Separation of duties on approvals',
      'Product library and product-aware content',
      'Optimisation recommendations',
    ],
    cta: 'Start free trial',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: PLACEHOLDER_PRICES.enterprise,
    cadence: 'for organisations',
    blurb: 'Multi-brand governance and the volume to match.',
    quotas: [
      { label: 'Campaigns', value: '1,000 / day · 10,000 / month' },
      { label: 'Posts per campaign', value: 'up to 50' },
    ],
    features: [
      'Multiple brand pages + governance',
      'Organisation roles and audit trail',
      'Priority AI capacity',
      'Named success partner',
    ],
    cta: 'Talk to us',
    featured: false,
  },
]

// ------------------------------------------------------------------ FAQ
export const FAQS = [
  {
    q: 'Is Isaac just a scheduler with AI bolted on?',
    a: 'No. Scheduling is one stage of eight. Isaac starts by reading your website and building a Brand DNA with confidence scores and evidence, plans a narrative arc across the whole campaign, generates each platform variant from scratch rather than rewriting one caption, routes everything through your approval workflow, publishes natively, then reads the results and comes back with ranked recommendations.',
  },
  {
    q: 'How does Isaac learn my brand?',
    a: 'Brand discovery scans your site page by page, extracts colours, type, keywords, social links and contact details, then synthesises eight Brand DNA fields — mission, vision, value proposition, audience, personality, tone, positioning and archetype. Conflicting signals are resolved rather than averaged, and every field keeps the evidence it was drawn from so you can correct it.',
  },
  {
    q: 'Which platforms can Isaac publish to?',
    a: 'Instagram, LinkedIn, X, TikTok, Facebook, YouTube, Threads, Pinterest, Bluesky, Reddit, Mastodon, Discord, Slack and Google Business — fourteen destinations, published natively with per-channel status, retry and rollback.',
  },
  {
    q: 'Can people outside my company review content?',
    a: 'Yes. Generate a scoped review link for a whole campaign or a specific set of posts, with an optional password, expiry and usage cap. External reviewers can comment or approve depending on the permission you grant, and every action lands in the campaign activity trail.',
  },
  {
    q: 'Does my team keep control over what goes out?',
    a: 'Completely. Choose a lightweight workflow — draft, review, scheduled, live — or a collaborative one with research, strategy, alpha, beta and final approval stages. Roles are enforced at every gate, and separation of duties means the person who edits is never the person who signs off.',
  },
  {
    q: 'What does "continuous learning" actually mean?',
    a: 'Analytics sync back from every connected platform on a schedule. Isaac scores each post and each creative variant, then produces a ranked list of moves with confidence attached: scale this variant, regenerate this post, sharpen this call to action, or wait for more data before deciding.',
  },
]

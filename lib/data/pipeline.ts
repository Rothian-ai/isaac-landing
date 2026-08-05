/**
 * The content lifecycle Isaac orchestrates, mirroring the real platform:
 * brand discovery → strategy → generation → variants → review → publish → learn.
 */

export interface PipelineStage {
  id: string
  index: number
  label: string
  kicker: string
  detail: string
  /** One-line version, used in the compact laws grid. */
  short: string
  /** Terminology drawn from the product itself. */
  artifacts: string[]
  hue: string
}

export const PIPELINE: PipelineStage[] = [
  {
    id: 'brand',
    short:
      'Reads every page of your site and resolves it into one Brand DNA, with confidence and evidence attached.',
    index: 0,
    label: 'Brand analysis',
    kicker: 'Observation',
    detail:
      'Isaac scans your site, reads every reachable page and resolves conflicting signals into one Brand DNA — each field carrying its own confidence score and the evidence behind it.',
    artifacts: ['Brand DNA', 'Archetype', 'Tone matrix', 'Consistency score'],
    hue: '#818cf8',
  },
  {
    id: 'strategy',
    short:
      'Infers the campaign type, goals, audience and offer from a single sentence, then plans the arc.',
    index: 1,
    label: 'Campaign strategy',
    kicker: 'First principles',
    detail:
      'From a single description Isaac infers the campaign type, goals, theme, audience, offer and call to action, then plans a narrative arc across every post in the campaign.',
    artifacts: ['Story plan', 'Post roles', 'Hook types', 'Feature distribution'],
    hue: '#6366f1',
  },
  {
    id: 'content',
    short:
      'Captions, hashtags and production-ready image prompts, each post knowing its role in the story.',
    index: 2,
    label: 'AI content',
    kicker: 'Creation',
    detail:
      'Captions, hashtags and production-ready image prompts stream in live — each post carrying its role in the arc and its connection to the post before it.',
    artifacts: ['Captions', 'Hashtags', 'Image prompts', 'Carousel slides'],
    hue: '#7c86f5',
  },
  {
    id: 'variants',
    short:
      'Every channel written from scratch against its own rules — never one caption trimmed to fit.',
    index: 3,
    label: 'Platform variants',
    kicker: 'Adaptation',
    detail:
      'Every channel gets content generated from scratch against its own rules — never a rewrite. Instagram gets Instagram. LinkedIn gets LinkedIn.',
    artifacts: ['14 destinations', 'Native hooks', 'Per-channel CTAs'],
    hue: '#60a5fa',
  },
  {
    id: 'approval',
    short:
      'Role gates, scoped reviewer links and an activity trail that survives the audit.',
    index: 4,
    label: 'Approval',
    kicker: 'Governance',
    detail:
      'Route work through a lightweight or collaborative workflow, invite external reviewers by secure link, and keep separation of duties intact end to end.',
    artifacts: ['Review stages', 'External links', 'Role gates', 'Activity trail'],
    hue: '#38bdf8',
  },
  {
    id: 'publish',
    short:
      'Scheduled to the minute and delivered natively, with per-channel status, retry and rollback.',
    index: 5,
    label: 'Publishing',
    kicker: 'Motion',
    detail:
      'Scheduled to the minute in the right timezone and delivered natively to every connected account, with per-platform status, retry and rollback.',
    artifacts: ['Editorial calendar', 'Native delivery', 'Per-channel status'],
    hue: '#22d3ee',
  },
  {
    id: 'analytics',
    short:
      'Reach, engagement, shares and saves synced back into one weighted rate you can trust.',
    index: 6,
    label: 'Analytics',
    kicker: 'Measurement',
    detail:
      'Reach, engagement, shares and saves sync back from every platform automatically, resolved into one weighted engagement rate you can actually trust.',
    artifacts: ['Reach', 'Engagement rate', 'Platform mix', 'Top posts'],
    hue: '#34d399',
  },
  {
    id: 'learning',
    short:
      'Scores every variant and returns ranked moves: scale, regenerate, sharpen, or wait for data.',
    index: 7,
    label: 'Continuous learning',
    kicker: 'Correction',
    detail:
      'Isaac reads the results, scores every variant, and returns with ranked moves: scale this, regenerate that, sharpen the call to action, collect more data here.',
    artifacts: ['Variant scoring', 'Ranked actions', 'Confidence', 'Experiments'],
    hue: '#a855f7',
  },
]

export interface PlatformDef {
  id: string
  label: string
  icon: string
  color: string
  /** Real per-platform generation rules from the campaign generation engine. */
  captionLength: string
  hashtags: string
  hook: string
}

/**
 * The 14 destinations the publishing pipeline supports.
 * Caption / hashtag / hook rules mirror the platform config used when
 * Isaac generates each platform variant independently.
 */
export const PLATFORMS: PlatformDef[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: '/icons/platforms/instagram.svg',
    color: '#a855f7',
    captionLength: '150–300 words',
    hashtags: '5–10',
    hook: 'Scroll-stopping question or bold opener',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: '/icons/platforms/linkedin.svg',
    color: '#38bdf8',
    captionLength: '200–400 words',
    hashtags: '3–5',
    hook: 'Insight, contrarian take or data point',
  },
  {
    id: 'twitter',
    label: 'X',
    icon: '/icons/platforms/twitter.svg',
    color: '#22d3ee',
    captionLength: 'Under 280 characters',
    hashtags: '1–2',
    hook: 'Sharp claim, no preamble',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: '/icons/platforms/tiktok.svg',
    color: '#f472b6',
    captionLength: '60–120 words',
    hashtags: '4–6',
    hook: 'First-second payoff, native voice',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: '/icons/platforms/facebook.svg',
    color: '#6366f1',
    captionLength: '80–200 words',
    hashtags: '2–4',
    hook: 'Conversational, community framing',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    icon: '/icons/platforms/youtube.svg',
    color: '#ef4444',
    captionLength: '120–250 words',
    hashtags: '3–5',
    hook: 'Searchable promise in line one',
  },
  {
    id: 'threads',
    label: 'Threads',
    icon: '/icons/platforms/threads.svg',
    color: '#e5e7eb',
    captionLength: 'Under 500 characters',
    hashtags: '1–3',
    hook: 'Casual, conversational opener',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    icon: '/icons/platforms/pinterest.svg',
    color: '#fb7185',
    captionLength: '40–100 words',
    hashtags: '3–6',
    hook: 'Outcome-led, keyword rich',
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    icon: '/icons/platforms/bluesky.svg',
    color: '#60a5fa',
    captionLength: 'Under 300 characters',
    hashtags: '0–2',
    hook: 'Direct, low-gloss',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    icon: '/icons/platforms/reddit.svg',
    color: '#fb923c',
    captionLength: '150–350 words',
    hashtags: 'None',
    hook: 'Context first, no marketing tone',
  },
  {
    id: 'mastodon',
    label: 'Mastodon',
    icon: '/icons/platforms/mastodon.svg',
    color: '#818cf8',
    captionLength: 'Under 500 characters',
    hashtags: '2–4',
    hook: 'Plain-spoken, community aware',
  },
  {
    id: 'discord',
    label: 'Discord',
    icon: '/icons/platforms/discord.svg',
    color: '#a5b4fc',
    captionLength: '40–120 words',
    hashtags: 'None',
    hook: 'Announcement voice',
  },
  {
    id: 'slack',
    label: 'Slack',
    icon: '/icons/platforms/slack.svg',
    color: '#34d399',
    captionLength: '40–120 words',
    hashtags: 'None',
    hook: 'Internal-update voice',
  },
  {
    id: 'google_business',
    label: 'Google Business',
    icon: '/icons/platforms/google_business.svg',
    color: '#fbbf24',
    captionLength: '60–150 words',
    hashtags: 'None',
    hook: 'Local intent + offer',
  },
]

export const PLATFORM_BY_ID = Object.fromEntries(PLATFORMS.map((p) => [p.id, p])) as Record<
  string,
  PlatformDef
>

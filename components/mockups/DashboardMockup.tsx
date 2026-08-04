'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, Clock, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { AppChrome } from './AppChrome'
import { IsaacAvatar } from '@/components/isaac/IsaacAvatar'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { CAMPAIGNS } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const STATS = [
  { label: 'Campaigns', value: '18', trend: '+4' },
  { label: 'Approval rate', value: '92%', trend: '+6pt' },
  { label: 'Pending', value: '3', trend: 'needs you' },
  { label: 'Scheduled', value: '41', trend: 'next 14d' },
]

const ATTENTION = [
  {
    icon: AlertTriangle,
    label: '3 campaigns awaiting your approval',
    sub: 'Oldest submitted 2 days ago',
    tone: 'amber',
  },
  {
    icon: Clock,
    label: 'Schedule backlog on Winter Refill',
    sub: '2 posts drifted past their window',
    tone: 'rose',
  },
]

const UPCOMING = [
  {
    time: 'Today 17:45',
    title: 'What early testers said',
    platforms: ['instagram', 'tiktok'],
  },
  { time: 'Tomorrow 11:00', title: 'Ask us anything', platforms: ['threads'] },
  { time: 'Fri 09:15', title: 'It is live', platforms: ['instagram', 'facebook'] },
]

const ACTIVITY = [
  { who: 'Isaac', what: 'generated 12 posts for Barrier Serum', when: '2h', avatar: null },
  {
    who: 'Nadia Prieto',
    what: 'approved post 03 via review link',
    when: '12m',
    avatar: '/images/avatars/np.svg',
  },
  {
    who: 'Alex Lindqvist',
    what: 'scheduled Winter Refill to 3 channels',
    when: '38m',
    avatar: '/images/avatars/al.svg',
  },
]

export function DashboardMockup() {
  return (
    <AppChrome
      active="dashboard"
      title="Dashboard"
      subtitle="Northwind Labs · everything that needs you, first"
    >
      <div className="space-y-3">
        {/* Attention bar */}
        <ul className="grid gap-2 sm:grid-cols-2">
          {ATTENTION.map((a, i) => {
            const Icon = a.icon
            return (
              <motion.li
                key={a.label}
                className={cn(
                  'flex items-start gap-2.5 rounded-xl border p-3',
                  a.tone === 'amber'
                    ? 'border-catalyst-amber/22 bg-catalyst-amber/[0.06]'
                    : 'border-catalyst-rose/22 bg-catalyst-rose/[0.06]'
                )}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
              >
                <Icon
                  size={13}
                  className={cn(
                    'mt-px shrink-0',
                    a.tone === 'amber' ? 'text-catalyst-amber' : 'text-catalyst-rose'
                  )}
                />
                <span className="min-w-0">
                  <span className="block text-[11.5px] font-medium text-white">
                    {a.label}
                  </span>
                  <span className="block text-[10px] text-ink-faint">{a.sub}</span>
                </span>
                <ArrowUpRight size={12} className="ml-auto shrink-0 text-ink-faint" />
              </motion.li>
            )
          })}
        </ul>

        {/* Quick stats */}
        <ul className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] grid-cols-2 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.li
              key={s.label}
              className="bg-white/[0.022] p-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.45, ease: EASE }}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
                {s.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold text-white">
                {s.value}
              </p>
              <p className="text-[9.5px] text-catalyst-secondary">{s.trend}</p>
            </motion.li>
          ))}
        </ul>

        <div className="grid gap-3 lg:grid-cols-[1.25fr_1fr]">
          {/* Recent campaigns */}
          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Recent campaigns
            </p>
            <ul className="mt-2.5 space-y-2">
              {CAMPAIGNS.map((c, i) => (
                <motion.li
                  key={c.id}
                  className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: EASE }}
                >
                  <span
                    className="h-7 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: c.accent }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium text-white">
                      {c.name}
                    </span>
                    <span className="block text-[9.5px] text-ink-faint">
                      {c.stageLabel} · {c.approved}/{c.posts} approved
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {c.channels.map((id) => (
                      <PlatformGlyph key={id} id={id} size={10} />
                    ))}
                  </span>
                  <Image
                    src={c.avatar}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                    className="shrink-0 rounded-full"
                  />
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="app-panel">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                Publishing next
              </p>
              <ul className="mt-2.5 space-y-2">
                {UPCOMING.map((u, i) => (
                  <motion.li
                    key={u.title}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.4, ease: EASE }}
                  >
                    <span className="w-[70px] shrink-0 font-mono text-[9px] text-catalyst-secondary">
                      {u.time}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[10.5px] text-white">
                      {u.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-1">
                      {u.platforms.map((p) => (
                        <PlatformGlyph key={p} id={p} size={10} />
                      ))}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="app-panel">
              <div className="flex items-center gap-2">
                <Sparkles size={11} className="text-catalyst-secondary" />
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                  Activity
                </p>
              </div>
              <ul className="mt-2.5 space-y-2">
                {ACTIVITY.map((a, i) => (
                  <motion.li
                    key={a.what}
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.25 + i * 0.08, duration: 0.4, ease: EASE }}
                  >
                    {a.avatar ? (
                      <Image
                        src={a.avatar}
                        alt=""
                        width={16}
                        height={16}
                        loading="lazy"
                        className="mt-px shrink-0 rounded-full"
                      />
                    ) : (
                      <IsaacAvatar size={16} rings={false} className="mt-px" />
                    )}
                    <span className="min-w-0 text-[10px] leading-snug text-ink-muted">
                      <span className="text-white">{a.who}</span> {a.what}
                      <span className="ml-1 text-ink-faint">· {a.when}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppChrome>
  )
}

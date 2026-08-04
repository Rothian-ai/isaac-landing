'use client'

import { motion } from 'framer-motion'
import { Check, Clock, Link2, MessageSquare, ShieldAlert, X } from 'lucide-react'
import Image from 'next/image'
import { AppChrome } from './AppChrome'
import { APPROVALS, LIGHTWEIGHT_STAGES } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const DECISION = {
  approved: {
    icon: Check,
    cls: 'border-catalyst-emerald/30 bg-catalyst-emerald/10 text-catalyst-emerald',
    label: 'Approved',
  },
  changes_requested: {
    icon: X,
    cls: 'border-catalyst-amber/30 bg-catalyst-amber/10 text-catalyst-amber',
    label: 'Changes requested',
  },
  pending: {
    icon: Clock,
    cls: 'border-white/12 bg-white/[0.04] text-ink-muted',
    label: 'Pending',
  },
} as const

export function ApprovalsMockup() {
  return (
    <AppChrome
      active="approvals"
      title="Approvals"
      subtitle="Internal reviewers and scoped external links, in one trail"
    >
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-2">
          {APPROVALS.map((a, i) => {
            const d = DECISION[a.decision]
            const Icon = d.icon
            return (
              <motion.article
                key={a.id}
                className="edge-light app-panel"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.09, duration: 0.5, ease: EASE }}
              >
                <div className="flex items-start gap-2.5">
                  <Image
                    src={a.avatar}
                    alt=""
                    width={26}
                    height={26}
                    loading="lazy"
                    className="mt-0.5 shrink-0 rounded-full"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[11px] font-medium text-white">
                        {a.reviewer}
                      </span>
                      {a.external && (
                        <span className="flex items-center gap-1 rounded-full border border-catalyst-accent/25 bg-catalyst-accent/10 px-1.5 py-px text-[8px] text-catalyst-accent">
                          <Link2 size={8} />
                          External
                        </span>
                      )}
                      <span className="font-mono text-[9px] text-ink-faint">{a.when}</span>
                      <span
                        className={cn(
                          'ml-auto flex items-center gap-1 rounded-full border px-1.5 py-px text-[8px]',
                          d.cls
                        )}
                      >
                        <Icon size={8} strokeWidth={3} />
                        {d.label}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[10px] text-ink-faint">
                      {a.campaign} · {a.post}
                    </p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink">
                      {a.note}
                    </p>
                  </div>
                </div>
              </motion.article>
            )
          })}

          <motion.div
            className="flex items-start gap-2.5 rounded-xl border border-catalyst-amber/20 bg-catalyst-amber/[0.06] p-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
          >
            <ShieldAlert size={13} className="mt-px shrink-0 text-catalyst-amber" />
            <p className="text-[11px] leading-relaxed text-ink-muted">
              <span className="text-white">Separation of duties.</span> Sofia edited post
              07, so her approval is blocked. The campaign is routed to the designated
              approver instead.
            </p>
          </motion.div>
        </div>

        <div className="space-y-3">
          {/* External review link */}
          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              External review link
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/25 px-2 py-1.5">
              <Link2 size={11} className="shrink-0 text-catalyst-secondary" />
              <span className="truncate font-mono text-[10px] text-ink-muted">
                /review/8f3c1a…d902
              </span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-[10px] text-ink-muted">
              <li className="flex items-center justify-between">
                <span>Permission</span>
                <span className="text-white">Comment</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Scope</span>
                <span className="text-white">4 of 12 posts</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Expires</span>
                <span className="text-white">in 6 days</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Uses</span>
                <span className="text-white">3 / 10</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Password</span>
                <span className="text-catalyst-emerald">Set</span>
              </li>
            </ul>
          </div>

          {/* Lightweight stage rail */}
          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Lightweight workflow
            </p>
            <ol className="mt-3 flex items-center">
              {LIGHTWEIGHT_STAGES.map((s, i) => (
                <li key={s.id} className="flex flex-1 items-center last:flex-none">
                  <motion.span
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[8px]',
                      i <= 1
                        ? 'border-catalyst-secondary bg-catalyst-primary/25 text-white'
                        : 'border-white/12 text-ink-faint'
                    )}
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.4, ease: EASE }}
                  >
                    {i <= 1 ? <Check size={8} strokeWidth={3} /> : i + 1}
                  </motion.span>
                  {i < LIGHTWEIGHT_STAGES.length - 1 && (
                    <motion.span
                      className="mx-1 h-px flex-1 origin-left"
                      style={{
                        backgroundColor:
                          i < 1 ? 'rgb(129 140 248)' : 'rgba(255,255,255,0.1)',
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: EASE }}
                    />
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-2 flex justify-between">
              {LIGHTWEIGHT_STAGES.map((s) => (
                <span key={s.id} className="text-[8px] text-ink-faint">
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="app-panel">
            <div className="flex items-center gap-2">
              <MessageSquare size={11} className="text-catalyst-secondary" />
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                Activity
              </p>
            </div>
            <ul className="mt-2 space-y-1.5 text-[10px] text-ink-muted">
              <li>Isaac generated 12 posts · 2h ago</li>
              <li>Mara submitted for approval · 1h ago</li>
              <li>Link shared with 2 reviewers · 58m ago</li>
              <li>Nadia approved post 03 · 12m ago</li>
            </ul>
          </div>
        </div>
      </div>
    </AppChrome>
  )
}

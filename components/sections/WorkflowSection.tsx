'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { ApprovalsMockup } from '@/components/mockups/ApprovalsMockup'
import { WorkflowBoardMockup } from '@/components/mockups/WorkflowBoardMockup'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const VIEWS = [
  {
    id: 'board',
    label: 'Campaign board',
    blurb:
      'Two workflow profiles ship out of the box. A lightweight four-stage path for individuals and fast teams, and a seven-stage collaborative path for organisations that need research, strategy, alpha, beta and a final gate.',
  },
  {
    id: 'approvals',
    label: 'Approvals & review',
    blurb:
      'Approvers, editors, managers and viewers each get exactly the capabilities their role allows. External reviewers arrive by scoped link — with an expiry, a usage cap and an optional password — and never see the rest of the workspace.',
  },
] as const

type ViewId = (typeof VIEWS)[number]['id']

const ROLES = [
  { role: 'Viewer', can: 'Read the campaign' },
  { role: 'Approver', can: 'Approve, reject, request changes' },
  { role: 'Editor', can: 'Edit content, media and settings' },
  { role: 'Manager', can: 'Full ops and publish — cannot self-approve' },
]

export function WorkflowSection() {
  const [view, setView] = useState<ViewId>('board')
  const current = VIEWS.find((v) => v.id === view)!

  return (
    <section id="workflow" className="section relative">
      <div className="container relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-catalyst-emerald" />
                Workflow & governance
              </span>
            </Reveal>
            <h2 className="display-section mt-5 text-balance">
              <WordReveal
                text="Speed, without giving up control of what goes out."
                highlight={['control']}
              />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Workflow views"
            className="glass inline-flex gap-1 self-start p-1 lg:self-end"
          >
            {VIEWS.map((v) => (
              <button
                key={v.id}
                role="tab"
                type="button"
                aria-selected={view === v.id}
                onClick={() => setView(v.id)}
                className={cn(
                  'relative rounded-xl px-4 py-2 text-sm transition-colors duration-300',
                  view === v.id ? 'text-white' : 'text-ink-muted hover:text-ink'
                )}
              >
                {view === v.id && (
                  <motion.span
                    layoutId="workflow-pill"
                    className="absolute inset-0 rounded-xl border border-catalyst-secondary/30 bg-catalyst-primary/15"
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                )}
                <span className="relative">{v.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="lede mt-6 max-w-3xl text-pretty"
          >
            {current.blurb}
          </motion.p>
        </Reveal>

        <div className="mt-12">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {view === 'board' ? <WorkflowBoardMockup /> : <ApprovalsMockup />}
          </motion.div>
        </div>

        {/* Role matrix */}
        <Reveal delay={0.1}>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <li key={r.role} className="bg-white/[0.022] p-5">
                <p className="font-mono text-2xs uppercase tracking-[0.2em] text-catalyst-secondary/80">
                  {r.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{r.can}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

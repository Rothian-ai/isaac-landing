'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { DashboardMockup } from '@/components/mockups/DashboardMockup'
import { Aurora } from '@/components/visuals/Aurora'
import { EASE, VIEWPORT } from '@/lib/motion'

const POINTS = [
  {
    k: 'It surfaces, not stores',
    v: 'The dashboard opens on what needs a decision — approvals waiting, posts that drifted past their window, campaigns about to stall.',
  },
  {
    k: 'Personal and organisation',
    v: 'Switch between a personal workspace and any organisation you belong to. Brand pages, campaigns and analytics follow the switch.',
  },
  {
    k: 'Everything leaves a trace',
    v: 'Generation, edits, submissions, approvals, publishes and rollbacks all land in one activity trail you can read backwards.',
  },
]

export function Workspace() {
  return (
    <section id="workspace" className="section relative">
      <Aurora intensity="soft" />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-primary" />
              The workspace
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="One surface that opens on what actually needs you."
              highlight={['needs']}
            />
          </h2>
        </div>

        <Reveal delay={0.1} amount={0.12} className="mt-14">
          <DashboardMockup />
        </Reveal>

        <motion.ul
          className="mt-10 grid gap-8 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {POINTS.map((p, i) => (
            <motion.li
              key={p.k}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: i * 0.1, duration: 0.55, ease: EASE }}
            >
              <h3 className="font-display text-base font-medium text-white">{p.k}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.v}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

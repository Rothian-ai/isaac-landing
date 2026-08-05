'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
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

/** The rest of the product, one click away — each screen gets its own section below. */
const SCREENS = [
  { label: 'Brand Intelligence', href: '#brand' },
  { label: 'Content Studio', href: '#studio' },
  { label: 'Campaign board', href: '#workflow' },
  { label: 'Approvals & review', href: '#workflow' },
  { label: 'Editorial calendar', href: '#calendar' },
  { label: 'Reports', href: '#learning' },
]

export function Workspace() {
  return (
    <section id="workspace" className="section-tight relative">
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

        {/* Depth: two dimmed panels behind suggest the rest of the product */}
        <Reveal delay={0.1} amount={0.1} className="relative mt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 -top-4 hidden h-16 rounded-2xl border border-white/[0.05] bg-white/[0.02] md:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-5 -top-2 hidden h-10 rounded-2xl border border-white/[0.07] bg-white/[0.03] md:block"
          />
          <div className="relative">
            <DashboardMockup />
          </div>
        </Reveal>

        {/* Jump straight to any other screen */}
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
              Also inside
            </span>
            {SCREENS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="chip group transition-colors duration-300 hover:border-catalyst-secondary/45 hover:text-white"
              >
                {s.label}
                <ArrowRight
                  size={11}
                  className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </Reveal>

        <motion.ul
          className="mt-14 grid gap-8 md:grid-cols-3"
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

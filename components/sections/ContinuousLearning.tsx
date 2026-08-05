'use client'

import { motion } from 'framer-motion'
import { AnalyticsMockup } from '@/components/mockups/AnalyticsMockup'
import { Counter } from '@/components/motion/Counter'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { EASE, VIEWPORT } from '@/lib/motion'

const PROOF = [
  { to: 38, suffix: '%', label: 'lift in engagement rate over 90 days' },
  { to: 4.1, suffix: '×', label: 'content output per marketer', decimals: 1 },
  { to: 2, suffix: ' days', label: 'average approval cycle, down from nine' },
]

export function ContinuousLearning() {
  return (
    <section id="learning" className="section relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[420px] opacity-30"
        style={{
          backgroundImage: 'url(/backgrounds/gravity-well.svg)',
          backgroundSize: 'cover',
        }}
      />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-violet" />
              Analytics & continuous learning
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="The loop closes. That is where the compounding starts."
              highlight={['compounding']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              Most tools stop at publish. Isaac treats publishing as the beginning of the
              measurement — because a campaign that cannot teach you anything was never
              really a campaign.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} amount={0.12} className="mt-14">
          <AnalyticsMockup />
        </Reveal>

        <motion.ul
          className="mt-14 grid gap-8 sm:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {PROOF.map((p, i) => (
            <motion.li
              key={p.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: i * 0.12, duration: 0.6, ease: EASE }}
            >
              <p className="display-section !text-5xl">
                <span className="gradient-text">
                  <Counter to={p.to} suffix={p.suffix} decimals={p.decimals ?? 0} />
                </span>
              </p>
              <p className="mx-auto mt-3 max-w-[16rem] text-sm text-ink-muted">{p.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

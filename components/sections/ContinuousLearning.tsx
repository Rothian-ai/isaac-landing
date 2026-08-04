'use client'

import { motion } from 'framer-motion'
import { AnalyticsMockup } from '@/components/mockups/AnalyticsMockup'
import { Counter } from '@/components/motion/Counter'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { EASE, VIEWPORT } from '@/lib/motion'

const LOOP = [
  { label: 'Publish', detail: 'Delivered natively, timestamped per channel' },
  { label: 'Measure', detail: 'Reach, engagement, shares and saves sync back' },
  { label: 'Score', detail: 'Every post and creative variant ranked' },
  { label: 'Recommend', detail: 'Scale, regenerate, sharpen or wait' },
  { label: 'Apply', detail: 'The next campaign starts smarter' },
]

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

        {/* The loop */}
        <Reveal delay={0.1} className="mt-14">
          <ol className="relative grid gap-3 md:grid-cols-5">
            <span
              aria-hidden
              className="absolute left-0 right-0 top-[19px] hidden h-px bg-gradient-to-r from-catalyst-primary/10 via-catalyst-secondary/40 to-catalyst-violet/25 md:block"
            />
            {LOOP.map((s, i) => (
              <motion.li
                key={s.label}
                className="relative"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.09, duration: 0.55, ease: EASE }}
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-catalyst-secondary/35 bg-void-100 font-mono text-xs text-catalyst-secondary">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-base font-medium text-white">
                  {s.label}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.detail}</p>
              </motion.li>
            ))}
          </ol>
        </Reveal>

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

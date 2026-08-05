'use client'

import { motion } from 'framer-motion'
import { IsaacPortrait } from '@/components/isaac/IsaacPortrait'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { Parallax } from '@/components/motion/Parallax'
import { fadeUp, stagger, VIEWPORT } from '@/lib/motion'

const TRAITS = [
  'Analytical',
  'Creative',
  'Current',
  'Observant',
  'Confident',
  'Collaborative',
  'Adaptive',
  'Quietly intelligent',
]

/** How he works, not what he ships — the capabilities live further down. */
const METHOD = [
  {
    step: 'Reads first',
    body: 'Your site, your products, your last ninety days of results — before a single suggestion.',
  },
  {
    step: 'Plans second',
    body: 'The whole arc, decided up front: what each post is for and how it builds on the one before it.',
  },
  {
    step: 'Measures always',
    body: 'What worked last month changes what he writes next month. The system has a memory and uses it.',
  },
]

export function MeetIsaac() {
  return (
    <section id="isaac" className="section relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-catalyst-secondary/30 to-transparent"
      />

      <div className="container relative">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-24">
          {/* Isaac himself */}
          <div className="lg:sticky lg:top-28">
            <Parallax distance={26}>
              <IsaacPortrait className="mx-auto max-w-[380px] lg:max-w-none" />

              <Reveal delay={0.15}>
                <div className="glass edge-light relative mt-6 p-6">
                  <p className="font-mono text-2xs uppercase tracking-[0.22em] text-ink-faint">
                    Personality
                  </p>
                  <motion.ul
                    className="mt-3 flex flex-wrap gap-1.5"
                    variants={stagger(0.1, 0.05)}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                  >
                    {TRAITS.map((t) => (
                      <motion.li key={t} variants={fadeUp}>
                        <span className="chip">{t}</span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  <div className="rule my-5" />

                  <blockquote>
                    <p className="font-display text-lg font-medium leading-snug text-white">
                      “Let&rsquo;s turn every idea into a conversation.”
                    </p>
                  </blockquote>
                </div>
              </Reveal>
            </Parallax>
          </div>

          {/* Capabilities */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
                Meet Isaac
              </span>
            </Reveal>
            <h2 className="display-section mt-5 text-balance">
              <WordReveal
                text="Not another tool. A teammate who already knows the brand."
                highlight={['teammate']}
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="lede mt-6 max-w-xl text-pretty">
                Isaac does not wait for a brief. It arrives with context — what you sell,
                how you sound, who listens, and what worked the last four times you tried
                something like this.
              </p>
            </Reveal>

            <motion.ul
              className="mt-10 space-y-px overflow-hidden rounded-2xl border border-white/[0.07]"
              variants={stagger(0.05, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {METHOD.map((m, i) => (
                <motion.li
                  key={m.step}
                  variants={fadeUp}
                  className="edge-light flex gap-5 bg-white/[0.022] p-5 transition-colors duration-500 hover:bg-white/[0.05]"
                >
                  <span className="mt-0.5 font-mono text-2xs text-catalyst-secondary/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-medium text-white">
                      {m.step}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {m.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  )
}

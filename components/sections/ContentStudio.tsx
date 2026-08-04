'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { StudioMockup } from '@/components/mockups/StudioMockup'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { PLATFORMS } from '@/lib/data/platforms'
import { fadeUp, stagger, VIEWPORT } from '@/lib/motion'

const FACTS = [
  {
    stat: 'Story-planned',
    body: 'Isaac assigns every post a role in the arc — awareness, education, social proof, conversion — and writes each one knowing what came before it.',
  },
  {
    stat: 'Product-aware',
    body: 'Features from your product library are distributed across the campaign so no post repeats the same angle twice.',
  },
  {
    stat: 'Carousel-native',
    body: 'Multi-slide stories are planned slide by slide, with the narrative beat and overlay text decided before any image is generated.',
  },
]

export function ContentStudio() {
  return (
    <section id="studio" className="section relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
              AI Content Studio
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Every channel written natively. Never a rewrite."
              highlight={['natively.']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              Most tools write one caption and trim it to fit. Isaac generates each platform
              variant from the core idea, against that platform&rsquo;s own rules for
              length, hooks, hashtags and calls to action.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} amount={0.12} className="mt-14">
          <StudioMockup />
        </Reveal>

        {/* Per-platform rules — the real generation config, surfaced */}
        <motion.ul
          className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger(0.05, 0.06)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {PLATFORMS.slice(0, 4).map((p) => (
            <motion.li
              key={p.id}
              variants={fadeUp}
              className="edge-light bg-white/[0.022] p-5 transition-colors duration-500 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-2.5">
                <PlatformGlyph id={p.id} size={16} />
                <span className="text-sm font-medium text-white">{p.label}</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-faint">Caption</dt>
                  <dd className="text-right text-ink-muted">{p.captionLength}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-faint">Hashtags</dt>
                  <dd className="text-right text-ink-muted">{p.hashtags}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-ink-faint">Hook</dt>
                  <dd className="text-right text-ink-muted">{p.hook}</dd>
                </div>
              </dl>
            </motion.li>
          ))}
        </motion.ul>

        <motion.ul
          className="mt-10 grid gap-6 md:grid-cols-3"
          variants={stagger(0.08, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {FACTS.map((f) => (
            <motion.li key={f.stat} variants={fadeUp}>
              <p className="font-display text-lg font-medium text-white">{f.stat}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.body}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

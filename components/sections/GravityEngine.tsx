'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { PIPELINE } from '@/lib/data/pipeline'
import { EASE, VIEWPORT } from '@/lib/motion'

/**
 * The eight laws at a glance. The hero orbit already plays this out in motion,
 * so this reads as the reference card rather than a second walkthrough.
 */
export function GravityEngine() {
  return (
    <section id="engine" className="section-tight relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-secondary" />
              The Marketing Gravity Engine
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal text="Eight laws. One closed system." highlight={['laws.']} />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              Not a checklist — a loop. Observation becomes strategy, strategy becomes
              motion, motion becomes evidence, and evidence sharpens the next observation.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE.map((s, i) => (
            <motion.li
              key={s.id}
              className="edge-light group relative bg-white/[0.022] p-5 transition-colors duration-500 hover:bg-white/[0.055]"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: (i % 4) * 0.07, duration: 0.5, ease: EASE }}
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: s.hue }}
              />
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.hue }}
                />
                <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
                  {String(i + 1).padStart(2, '0')} · {s.kicker}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-medium text-white">
                {s.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.short}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

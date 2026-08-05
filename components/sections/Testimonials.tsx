'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { TESTIMONIALS } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'

const LOGOS = ['northwind', 'lumen', 'verta', 'cobalt', 'aperture', 'solstice']

export function Testimonials() {
  return (
    <section className="section relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-amber" />
              In production
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Teams who stopped briefing and started shipping."
              highlight={['shipping.']}
            />
          </h2>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              className="edge-light glass flex flex-col p-7"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: (i % 2) * 0.1, duration: 0.65, ease: EASE }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-white">
                  {t.metric}
                </span>
                <span className="text-xs text-ink-faint">{t.metricLabel}</span>
              </div>

              <blockquote className="mt-5 flex-1">
                <p className="text-[15px] leading-relaxed text-ink text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                <Image
                  src={t.avatar}
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                  className="rounded-full"
                />
                <span>
                  <span className="block text-sm font-medium text-white">{t.name}</span>
                  <span className="block text-xs text-ink-faint">{t.role}</span>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="mask-fade-x mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-ink-faint">
            {LOGOS.map((l) => (
              <span
                key={l}
                role="img"
                aria-label={l}
                className="block h-[20px] w-[140px] bg-ink-muted opacity-40 transition-opacity duration-500 hover:opacity-75"
                style={{
                  WebkitMaskImage: `url(/images/logos/${l}.svg)`,
                  maskImage: `url(/images/logos/${l}.svg)`,
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Magnetic } from '@/components/motion/Magnetic'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { PRICING } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <section id="pricing" className="section relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-secondary" />
              Pricing
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Start in orbit. Scale with momentum."
              highlight={['momentum.']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-xl text-pretty">
              Every plan includes brand discovery, the full generation pipeline and the
              editorial calendar. You are choosing scale and governance, not capability.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PRICING.map((p, i) => (
            <motion.li
              key={p.id}
              className={cn(
                'edge-light relative flex flex-col p-6',
                p.featured ? 'glass-strong xl:-my-3 xl:py-9' : 'glass'
              )}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: i * 0.08, duration: 0.65, ease: EASE }}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-catalyst-gradient px-3 py-1 text-2xs font-semibold uppercase tracking-widest text-white shadow-lift">
                  Most teams
                </span>
              )}

              <h3 className="font-display text-lg font-medium text-white">{p.name}</h3>
              <p className="mt-1.5 min-h-[2.5rem] text-sm text-ink-muted">{p.blurb}</p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-white">
                  {p.price}
                </span>
                <span className="text-xs text-ink-faint">{p.cadence}</span>
              </div>

              {/* Real platform quotas */}
              <dl className="mt-5 space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                {p.quotas.map((q) => (
                  <div key={q.label} className="flex items-baseline justify-between gap-3">
                    <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
                      {q.label}
                    </dt>
                    <dd className="text-right text-xs text-white">{q.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      size={13}
                      strokeWidth={3}
                      className="mt-1 shrink-0 text-catalyst-secondary"
                    />
                    <span className="text-sm leading-relaxed text-ink-muted">{f}</span>
                  </li>
                ))}
              </ul>

              <Magnetic strength={0.16} className="mt-7 block">
                <a
                  href="#cta"
                  className={cn(
                    'w-full justify-center !px-5',
                    p.featured ? 'btn-primary' : 'btn-ghost'
                  )}
                >
                  {p.cta}
                </a>
              </Magnetic>
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-xs text-ink-faint">
            Campaign and post limits are enforced by the platform · No credit card to start
            · Prices exclude VAT
          </p>
        </Reveal>
      </div>
    </section>
  )
}

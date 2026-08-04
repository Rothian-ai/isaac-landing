'use client'

import { motion } from 'framer-motion'
import { FileSearch, Fingerprint, Palette, Waves } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { Parallax } from '@/components/motion/Parallax'
import { BrandDnaMockup } from '@/components/mockups/BrandDnaMockup'
import { fadeUp, stagger, VIEWPORT } from '@/lib/motion'

const STEPS = [
  {
    icon: FileSearch,
    title: 'It reads everything',
    body: 'Give Isaac a URL. It crawls the site page by page, strips the navigation noise and keeps the sentences that actually carry meaning.',
  },
  {
    icon: Palette,
    title: 'It extracts the surface',
    body: 'Colours, typography, logo geometry, keywords, social links and contact details — pulled out and normalised into a working brand kit.',
  },
  {
    icon: Fingerprint,
    title: 'It synthesises the DNA',
    body: 'Eight fields — mission, vision, value proposition, audience, personality, tone, positioning, archetype — each with a confidence score and the evidence behind it.',
  },
  {
    icon: Waves,
    title: 'It resolves contradictions',
    body: 'When your about page and your product pages disagree, Isaac reconciles them rather than averaging them, and tells you how consistent the brand actually is.',
  },
]

export function BrandDiscovery() {
  return (
    <section id="brand" className="section relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'url(/backgrounds/orbital-field.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage:
            'radial-gradient(ellipse 60% 50% at 50% 40%, #000 10%, transparent 75%)',
        }}
      />

      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-catalyst-secondary" />
                Brand discovery
              </span>
            </Reveal>
            <h2 className="display-section mt-5 text-balance">
              <WordReveal
                text="Isaac learns your brand before it writes a single word."
                highlight={['learns']}
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="lede mt-6 max-w-xl text-pretty">
                Onboarding is not a form. It is an investigation. By the time you reach your
                first campaign, Isaac already knows how you sound, what you stand for and
                who is listening.
              </p>
            </Reveal>

            <motion.ul
              className="mt-10 space-y-6"
              variants={stagger(0.08, 0.12)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {STEPS.map((s) => {
                const Icon = s.icon
                return (
                  <motion.li key={s.title} variants={fadeUp} className="flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-catalyst-secondary">
                      <Icon size={15} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-medium text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {s.body}
                      </p>
                    </div>
                  </motion.li>
                )
              })}
            </motion.ul>
          </div>

          <Parallax distance={36}>
            <Reveal amount={0.15}>
              <BrandDnaMockup />
            </Reveal>
          </Parallax>
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { CalendarDays, Fingerprint, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { StudioMockup } from '@/components/mockups/StudioMockup'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { PLATFORMS } from '@/lib/data/platforms'
import { fadeUp, stagger, VIEWPORT } from '@/lib/motion'

/** Four bites, not four paragraphs — the mockup above does the explaining. */
const CAPABILITIES = [
  {
    icon: Fingerprint,
    title: 'Learns your brand',
    body: 'Point it at your website. It reads every page and builds your Brand DNA — tone, audience, positioning.',
    proof: 'No re-explaining your brand in every prompt.',
  },
  {
    icon: Sparkles,
    title: 'Plans before it writes',
    body: 'One sentence becomes a campaign — the arc, then captions, hashtags and images for every channel.',
    proof: 'A first draft that reads like a third.',
  },
  {
    icon: ShieldCheck,
    title: 'Respects your sign-off',
    body: 'Roles enforced at every gate. The person who edits is never the person who approves.',
    proof: 'Approvals stop living in email.',
  },
  {
    icon: CalendarDays,
    title: 'Ships and keeps watch',
    body: 'Scheduled to the minute, published natively to fourteen destinations, with retry and rollback.',
    proof: 'Nothing exported, nothing copy-pasted.',
  },
]

const ROW = [...PLATFORMS, ...PLATFORMS]

export function Capabilities() {
  return (
    <section id="capabilities" className="section-tight relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
              What Isaac handles
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Everything between the idea and the results."
              highlight={['results.']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              One system, not eleven tabs.
            </p>
          </Reveal>
        </div>

        {/* Show it working first — the cards below are captions, not a pitch. */}
        <Reveal delay={0.1} amount={0.1} className="mt-12">
          <StudioMockup />
        </Reveal>

        {/* A caption row, not cards — four columns reading across under the
            screen they describe. */}
        <motion.ul
          className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger(0.05, 0.09)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {CAPABILITIES.map((c) => {
            const Icon = c.icon
            return (
              <motion.li key={c.title} variants={fadeUp} className="group relative pt-4">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-white/[0.09]"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-catalyst-gradient transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-2">
                  <Icon size={14} className="shrink-0 text-catalyst-secondary" />
                  <h3 className="font-display text-[15px] font-medium text-white">
                    {c.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.body}</p>
                <p className="mt-2 text-xs leading-relaxed text-catalyst-secondary/85">
                  {c.proof}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      {/* Channels */}
      <div id="channels" className="relative mt-16">
        <div className="container">
          <Reveal>
            <p className="text-center font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint">
              Delivered natively to every connected account
            </p>
          </Reveal>
        </div>

        <div className="mask-fade-x relative mt-7 overflow-hidden">
          <motion.ul
            className="flex w-max items-center gap-3"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
          >
            {ROW.map((p, i) => (
              <li key={`${p.id}-${i}`}>
                <span className="glass edge-light flex items-center gap-2.5 whitespace-nowrap px-5 py-3">
                  <PlatformGlyph id={p.id} size={17} />
                  <span className="text-sm text-ink">{p.label}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

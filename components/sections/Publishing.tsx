'use client'

import { motion } from 'framer-motion'
import { CalendarMockup } from '@/components/mockups/CalendarMockup'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { PLATFORMS } from '@/lib/data/platforms'
import { EASE, VIEWPORT } from '@/lib/motion'

const ROW = [...PLATFORMS, ...PLATFORMS]

export function Publishing() {
  return (
    <section id="calendar" className="section relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-cyan" />
              Scheduling & publishing
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="One calendar. Fourteen destinations. Nothing exported."
              highlight={['Fourteen']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              Drag a post to move it. Isaac re-resolves the schedule in your workspace
              timezone, keeps per-channel publish state, and retries or rolls back on its
              own when a platform misbehaves.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} amount={0.12} className="mt-14">
          <CalendarMockup />
        </Reveal>
      </div>

      {/* Channel marquee — momentum, literally */}
      <div id="channels" className="relative mt-16 md:mt-20">
        <div className="container">
          <Reveal>
            <p className="text-center font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint">
              Native delivery to every connected account
            </p>
          </Reveal>
        </div>

        <div className="mask-fade-x relative mt-8 overflow-hidden">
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

        <div className="container mt-10">
          <motion.ul
            className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {[
              {
                t: 'Per-channel status',
                b: 'A campaign can go live on Instagram while LinkedIn is still in review. Isaac tracks each channel separately.',
              },
              {
                t: 'Retry and rollback',
                b: 'Failed deliveries are retried with backoff. A published post can be rolled back from the same screen.',
              },
              {
                t: 'Backlog detection',
                b: 'When scheduled posts drift past their window, Isaac raises it on the dashboard before it becomes a gap.',
              },
            ].map((x, i) => (
              <motion.li
                key={x.t}
                className="bg-white/[0.022] p-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.1, duration: 0.55, ease: EASE }}
              >
                <h3 className="font-display text-base font-medium text-white">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{x.b}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

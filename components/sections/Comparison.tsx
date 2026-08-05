'use client'

import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { EASE, VIEWPORT } from '@/lib/motion'

interface Row {
  aspect: string
  stack: string
  isaac: string
}

/** Every Isaac column entry describes behaviour the platform actually has. */
const ROWS: Row[] = [
  {
    aspect: 'Brand knowledge',
    stack: 'Re-explained in every prompt, and slightly different each time',
    isaac:
      'Learned once from your site, with confidence scores and evidence you can correct',
  },
  {
    aspect: 'Campaign planning',
    stack: 'A spreadsheet, a group chat and good intentions',
    isaac: 'A narrative arc planned across every post before a word is written',
  },
  {
    aspect: 'Per-channel copy',
    stack: 'One caption, trimmed until it fits the next platform',
    isaac:
      'Each channel generated from scratch against its own length, hook and hashtag rules',
  },
  {
    aspect: 'Approvals',
    stack: 'Screenshots over email, chased for a week',
    isaac: 'Role gates, separation of duties and scoped reviewer links inside the workflow',
  },
  {
    aspect: 'Publishing',
    stack: 'Export, copy, paste, repeat — once per platform',
    isaac: 'Fourteen destinations natively, with per-channel status, retry and rollback',
  },
  {
    aspect: 'After it goes out',
    stack: 'Numbers in four dashboards, and nothing that remembers them',
    isaac: 'Variants scored against real reach, returned as ranked moves with confidence',
  },
]

export function Comparison() {
  return (
    <section id="compare" className="section relative">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-emerald" />
              The difference
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="One teammate, or eleven tabs and a group chat."
              highlight={['teammate,']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              The tools you already use can each do one stage well. None of them carry
              context into the next one — which is where the week actually goes.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
            {/* Column headers */}
            <div className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="hidden bg-void-100 p-4 sm:block" />
              <div className="bg-void-100 p-4">
                <p className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
                  The usual stack
                </p>
              </div>
              <div className="relative bg-void-100 p-4">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-catalyst-gradient"
                />
                <p className="font-mono text-2xs uppercase tracking-[0.2em] text-catalyst-secondary">
                  With Isaac
                </p>
              </div>
            </div>

            {ROWS.map((r, i) => (
              <motion.div
                key={r.aspect}
                className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)]"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}
              >
                <div className="bg-void-100 p-4 sm:p-5">
                  <p className="font-display text-sm font-medium text-white">{r.aspect}</p>
                </div>
                <div className="flex gap-2.5 bg-void-100 p-4 sm:p-5">
                  <Minus size={13} className="mt-0.5 shrink-0 text-ink-faint" />
                  <p className="text-sm leading-relaxed text-ink-faint">{r.stack}</p>
                </div>
                <div className="flex gap-2.5 bg-void-100/60 p-4 sm:p-5">
                  <Check
                    size={13}
                    strokeWidth={3}
                    className="mt-0.5 shrink-0 text-catalyst-emerald"
                  />
                  <p className="text-sm leading-relaxed text-ink">{r.isaac}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

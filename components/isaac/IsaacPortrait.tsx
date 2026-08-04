'use client'

import { motion } from 'framer-motion'
import { IsaacMedia } from './IsaacMedia'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Editorial portrait — Isaac inside his own gravity well. */
export function IsaacPortrait({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.figure
      className={cn('relative', className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.95, ease: EASE }}
    >
      {/* Field behind him */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(99,102,241,0.5), rgba(96,165,250,0.14) 52%, transparent 74%)',
        }}
      />

      <motion.svg
        aria-hidden
        viewBox="0 0 400 520"
        className="pointer-events-none absolute -inset-x-10 -inset-y-6 -z-10 h-[calc(100%+3rem)] w-[calc(100%+5rem)]"
        animate={reduced ? undefined : { rotate: [0, 360] }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <ellipse
          cx="200"
          cy="260"
          rx="186"
          ry="96"
          fill="none"
          stroke="rgba(129,140,248,0.35)"
          strokeWidth="1"
          transform="rotate(-16 200 260)"
        />
        <ellipse
          cx="200"
          cy="260"
          rx="150"
          ry="200"
          fill="none"
          stroke="rgba(96,165,250,0.2)"
          strokeWidth="1"
          strokeDasharray="4 12"
        />
      </motion.svg>

      {/* The frame — arch top, the one shape that reads as a portrait */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden border border-white/10"
        style={{
          borderRadius: '999px 999px 1.75rem 1.75rem',
          background: 'linear-gradient(180deg, #131a2e 0%, #05080f 100%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.12), 0 50px 110px -50px rgba(99,102,241,0.75)',
        }}
      >
        <IsaacMedia sizes="(max-width: 1024px) 90vw, 420px" priority focalY="26%" />

        {/* Rim light along the arch */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: 'inherit',
            boxShadow:
              'inset 0 0 0 1px rgba(129,140,248,0.35), inset 0 -80px 120px -60px rgba(99,102,241,0.6)',
          }}
        />

        {/* Nameplate */}
        <figcaption className="absolute inset-x-0 bottom-0 p-6">
          <p className="font-mono text-2xs uppercase tracking-[0.28em] text-catalyst-secondary">
            The Social Catalyst
          </p>
          <p className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-white">
            Isaac
          </p>
          <p className="mt-2 max-w-[22rem] text-sm leading-relaxed text-ink-muted">
            Creates, schedules and improves social content that keeps brands visible,
            relevant and engaging.
          </p>
        </figcaption>
      </div>

      {/* Status pill — he is always on */}
      <motion.span
        className="absolute -right-3 top-8 flex items-center gap-2 rounded-full border border-white/12 bg-void-100/85 px-3 py-1.5 backdrop-blur-md sm:-right-6"
        initial={{ opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-catalyst-emerald opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-catalyst-emerald" />
        </span>
        <span className="text-2xs text-ink">Working on 4 campaigns</span>
      </motion.span>
    </motion.figure>
  )
}

'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { EASE, fadeUp, stagger, VIEWPORT } from '@/lib/motion'
import { seeded } from '@/lib/utils'

const SCATTER = [
  'a Slack thread from March',
  'the deck nobody opened',
  'three competing tone docs',
  'a Notion page called “ideas”',
  'last quarter’s hashtags',
  'a screenshot of a good post',
  'the brand guidelines PDF',
  'a voice note at 11pm',
  'four half-written captions',
  'the campaign we never ran',
]

const COSTS = [
  {
    stat: '11',
    unit: 'tools',
    line: 'A caption written in one place, designed in another, scheduled in a third and measured in a fourth — and not one of them knows your brand.',
  },
  {
    stat: '9',
    unit: 'days',
    line: 'A typical approval cycle, most of it spent waiting on someone outside the tool to reply to an email with a screenshot attached.',
  },
  {
    stat: '0',
    unit: 'memory',
    line: 'Last quarter taught you something. Nothing in the stack remembers it, so next quarter starts from the same blank page.',
  },
]

function ScatterChip({
  text,
  index,
  spread,
  reduced,
  amp,
}: {
  text: string
  index: number
  spread: MotionValue<number>
  reduced: boolean
  /** Scales the drift so small screens stay inside the frame. */
  amp: number
}) {
  const ax = (seeded(index + 1) - 0.5) * 2
  const ay = (seeded(index + 21) - 0.5) * 2
  const rot = (seeded(index + 41) - 0.5) * 26

  const x = useTransform(spread, (s) => ax * 150 * s * amp)
  const y = useTransform(spread, (s) => ay * 190 * s * amp)
  const rotate = useTransform(spread, (s) => rot * s)
  const opacity = useTransform(spread, [1.5, 1, 0.15], [0.3, 0.85, 1])

  // Motion values take over only after mount, so the server never has to
  // serialise a transform the client would round differently.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const animated = mounted && !reduced

  return (
    <motion.span
      className="absolute"
      style={{
        left: `${(50 + ax * 14).toFixed(1)}%`,
        top: `${(50 + ay * 24).toFixed(1)}%`,
        ...(animated ? { x, y, rotate, opacity } : null),
      }}
    >
      <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/[0.09] bg-void-100/80 px-3 py-1.5 text-xs text-ink-muted backdrop-blur-sm">
        {text}
      </span>
    </motion.span>
  )
}

export function Problem() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  /** Fragments drift wide on entry, then collapse inward — entropy, then order. */
  const spread = useTransform(scrollYProgress, [0, 0.5, 1], [1.5, 1, 0.14])

  const [amp, setAmp] = useState(1)
  useEffect(() => {
    const measure = () => setAmp(Math.min(1, window.innerWidth / 1180))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section ref={ref} className="section relative">
      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-catalyst-rose" />
                The problem
              </span>
            </Reveal>
            <h2 className="display-section mt-5 text-balance">
              <WordReveal
                text="Your best ideas are scattered across a dozen places that never talk."
                highlight={['scattered']}
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="lede mt-6 text-pretty">
                Marketing rarely fails from a shortage of ideas. It fails because ideas lose
                momentum — between the thought and the post, the post and the approval, the
                approval and any proof it worked.
              </p>
            </Reveal>

            <motion.dl
              className="mt-10 space-y-px overflow-hidden rounded-2xl border border-white/[0.07]"
              variants={stagger(0.1, 0.12)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {COSTS.map((c) => (
                <motion.div
                  key={c.unit}
                  variants={fadeUp}
                  className="edge-light group flex gap-5 bg-white/[0.022] p-5 transition-colors duration-500 hover:bg-white/[0.045]"
                >
                  <dt className="flex w-12 shrink-0 flex-col items-center">
                    <span className="font-display text-3xl font-semibold leading-none text-white">
                      {c.stat}
                    </span>
                    <span className="mt-1 font-mono text-2xs uppercase tracking-widest text-catalyst-rose/80">
                      {c.unit}
                    </span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-muted">{c.line}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>

          <div className="relative min-h-[380px] sm:min-h-[440px] lg:min-h-[520px]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[2rem] border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent"
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'url(/backgrounds/constellation.svg)',
                backgroundSize: 'cover',
                maskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 72%)',
              }}
            />

            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
            >
              <div className="relative h-28 w-28">
                <div className="absolute inset-0 rounded-full bg-catalyst-primary/25 blur-2xl" />
                <div className="animate-pulse-ring absolute inset-0 rounded-full border border-catalyst-secondary/40" />
                <div className="absolute inset-[42%] rounded-full bg-white/70 blur-[2px]" />
              </div>
            </motion.div>

            {SCATTER.map((text, i) => (
              <ScatterChip
                key={text}
                text={text}
                index={i}
                spread={spread}
                reduced={reduced}
                amp={amp}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

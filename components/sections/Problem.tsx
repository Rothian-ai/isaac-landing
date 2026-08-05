'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { EASE, fadeUp, stagger, VIEWPORT } from '@/lib/motion'

const SCATTER = [
  'a Slack thread from March',
  'the deck nobody opened',
  'three competing tone docs',
  'a Notion page of “ideas”',
  'last quarter’s hashtags',
  'a screenshot of a good post',
  'the brand guidelines PDF',
  'a voice note at 11pm',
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

/**
 * Chips sit on a deliberate ellipse rather than at random points — the field
 * reads as a system being pulled together, not as debris. Scroll draws each one
 * along its own radius toward the core.
 */
const RING = SCATTER.map((text, i) => {
  const angle = (i / SCATTER.length) * Math.PI * 2 - Math.PI / 2
  return {
    text,
    // Fractions of the container's half-width / half-height. The horizontal
    // radius stays tight because the pills are wide — they carry their own
    // half-width outward on top of it. Alternating radii keep the ring from
    // reading as a perfect wheel.
    rx: 0.5 + (i % 2 === 0 ? 0.07 : -0.06),
    ry: 0.74 + (i % 3 === 0 ? 0.06 : -0.05),
    cos: Math.cos(angle),
    sin: Math.sin(angle),
    tilt: Math.round(Math.cos(angle * 2) * 50) / 10,
  }
})

function ScatterChip({
  item,
  index,
  pull,
  box,
  reduced,
}: {
  item: (typeof RING)[number]
  index: number
  /** 1 = resting on the ring, 0 = collapsed into the core. */
  pull: MotionValue<number>
  /** Measured container size — percentage transforms would resolve against the
   *  chip's own box, not the field, and collapse everything into the middle. */
  box: { w: number; h: number }
  reduced: boolean
}) {
  const x = useTransform(pull, (p) => item.cos * item.rx * (box.w / 2) * p)
  const y = useTransform(pull, (p) => item.sin * item.ry * (box.h / 2) * p)
  const rotate = useTransform(pull, (p) => item.tilt * p)
  const opacity = useTransform(pull, [1.12, 1, 0.2], [0, 0.9, 0.35])

  return (
    <motion.span
      className="absolute left-1/2 top-1/2"
      // Origin at the anchor point: framer writes its own transform, which
      // would otherwise drop a Tailwind -translate-x-1/2 and hang each pill off
      // its top-left corner. The inner span does the centring instead.
      style={
        reduced
          ? { transformOrigin: '0 0' }
          : { x, y, rotate, opacity, transformOrigin: '0 0' }
      }
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ delay: index * 0.06, duration: 0.6, ease: EASE }}
    >
      <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/[0.1] bg-void-100/85 px-3 py-1.5 text-xs text-ink-muted shadow-[0_8px_24px_-12px_rgba(2,6,23,0.9)] backdrop-blur-sm">
        {item.text}
      </span>
    </motion.span>
  )
}

export function Problem() {
  const ref = useRef<HTMLElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  /** Wide on entry, collapsing inward as the section is read. */
  const pull = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 0.2])
  const lineOpacity = useTransform(scrollYProgress, [0.25, 0.6], [0, 0.5])

  const [box, setBox] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = fieldRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setBox({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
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

          <div
            ref={fieldRef}
            className="relative aspect-[5/4] w-full sm:aspect-[6/5] lg:aspect-square"
          >
            <div
              aria-hidden
              className="absolute inset-0 rounded-[2rem] border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent"
            />

            {/* Radii drawn from each chip to the core, brightening as they converge */}
            <motion.svg
              aria-hidden
              viewBox="0 0 200 200"
              className="absolute inset-0 h-full w-full"
              style={reduced ? { opacity: 0.28 } : { opacity: lineOpacity }}
            >
              {RING.map((r, i) => (
                <line
                  key={i}
                  x1="100"
                  y1="100"
                  x2={100 + r.cos * r.rx * 100}
                  y2={100 + r.sin * r.ry * 100}
                  stroke="url(#pl-grad)"
                  strokeWidth="0.6"
                />
              ))}
              <defs>
                <linearGradient id="pl-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* The core they are all being drawn into */}
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
            >
              <div className="relative h-24 w-24">
                <div className="absolute inset-0 rounded-full bg-catalyst-primary/30 blur-2xl" />
                <div className="animate-pulse-ring absolute inset-0 rounded-full border border-catalyst-secondary/40" />
                <div className="absolute inset-[40%] rounded-full bg-white/75 blur-[2px]" />
              </div>
            </motion.div>

            {RING.map((item, i) => (
              <ScatterChip
                key={item.text}
                item={item}
                index={i}
                pull={pull}
                box={box}
                reduced={reduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

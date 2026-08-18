'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { Magnetic } from '@/components/motion/Magnetic'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { Aurora } from '@/components/visuals/Aurora'
import { GravityField } from '@/components/visuals/GravityField'
import { GridBackdrop } from '@/components/visuals/GridBackdrop'
import { OrbitLifecycle } from '@/components/visuals/OrbitLifecycle'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { PLATFORMS } from '@/lib/data/platforms'
import { BOOK_DEMO_HREF } from '@/lib/data/product'
import { EASE } from '@/lib/motion'

const STRIP = [
  'instagram',
  'linkedin',
  'tiktok',
  'twitter',
  'facebook',
  'youtube',
  'threads',
  'pinterest',
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0])
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <Aurora intensity="strong" />
      <GridBackdrop />
      <GravityField density={110} />

      <div className="container relative">
        <motion.div
          style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.a
            href="#catalyst"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="chip-accent group mb-7 hover:border-catalyst-secondary/60"
          >
            <Sparkles size={13} className="text-catalyst-accent" />
            <span>Meet Isaac — your brand&rsquo;s new teammate</span>
            <ArrowRight
              size={12}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </motion.a>

          <h1 className="display-hero text-balance">
            {['Great', 'marketing', 'is'].map((w, i) => (
              <span key={w} className="line-mask">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: EASE, delay: 0.18 + i * 0.07 }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="line-mask">
              <motion.span
                className="gradient-text inline-block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: EASE, delay: 0.39 }}
              >
                governed,
              </motion.span>
            </span>
            <br />
            <span className="line-mask">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: EASE, delay: 0.46 }}
              >
                not&nbsp;guessed.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.62 }}
            className="lede mx-auto mt-7 max-w-2xl text-pretty"
          >
            Isaac is an AI Social Catalyst. It learns your brand from the inside out, plans
            the campaign, writes every post for every channel, moves it through your
            approvals, publishes it — then reads the results and comes back with the next
            move.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.74 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Magnetic strength={0.24} className="w-full sm:w-auto">
              <a
                href={BOOK_DEMO_HREF}
                className="btn-primary w-full !px-7 !py-3.5 sm:w-auto"
              >
                Book a demo
                <ArrowRight size={16} />
              </a>
            </Magnetic>
            <a href="#catalyst" className="btn-ghost w-full !py-3.5 sm:w-auto">
              <Play size={14} />
              Try Isaac now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="mt-10 flex flex-col items-center gap-3.5"
          >
            <span className="font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint">
              Publishes natively to
            </span>
            <span className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {STRIP.map((id) => (
                <PlatformGlyph
                  key={id}
                  id={id}
                  size={24}
                  className="opacity-85 transition-opacity duration-300 hover:opacity-100"
                />
              ))}
              <span className="text-sm text-ink-muted">
                +{PLATFORMS.length - STRIP.length} more
              </span>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          style={reduced ? undefined : { scale: orbitScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          // Clearance for the copy's downward drift: at full scroll it travels
          // 140px while the orbit grows into the space above it.
          className="relative mx-auto mt-4 max-w-5xl md:mt-8 lg:mt-4"
        >
          <OrbitLifecycle />
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void"
      />
    </section>
  )
}

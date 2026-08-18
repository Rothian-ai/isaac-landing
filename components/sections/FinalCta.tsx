'use client'

import { motion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { IsaacAvatar } from '@/components/isaac/IsaacAvatar'
import { Magnetic } from '@/components/motion/Magnetic'
import { BOOK_DEMO_HREF } from '@/lib/data/product'
import { Reveal } from '@/components/motion/Reveal'
import { GravityField } from '@/components/visuals/GravityField'
import { EASE, stagger, VIEWPORT } from '@/lib/motion'

/**
 * A line starts translated fully below its `overflow-hidden` mask, so its own
 * intersection ratio is pinned at 0 — the trigger has to sit on the unclipped
 * heading or the words never arrive. Same rule as WordReveal.
 */
const line: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE } },
}

export function FinalCta() {
  return (
    <section id="cta" className="relative [overflow:clip] py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'url(/backgrounds/orbital-field.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage:
            'radial-gradient(ellipse 62% 62% at 50% 50%, #000 8%, transparent 76%)',
        }}
      />
      <GravityField density={70} reach={230} />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="mx-auto mb-8 w-fit">
              <IsaacAvatar size={104} pulse />
            </div>
          </Reveal>

          <motion.h2
            className="display-hero !text-[clamp(2.4rem,5.6vw,4.6rem)] text-balance"
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={stagger(0, 0.09)}
          >
            <span className="line-mask">
              <motion.span className="inline-block" variants={line}>
                Let&rsquo;s turn every idea
              </motion.span>
            </span>
            <br />
            <span className="line-mask">
              <motion.span className="gradient-text inline-block" variants={line}>
                into a conversation.
              </motion.span>
            </span>
          </motion.h2>

          <Reveal delay={0.2}>
            <p className="lede mx-auto mt-7 max-w-xl text-pretty">
              Bring a website and a campaign you have been putting off. In thirty minutes
              you will watch Isaac learn the brand and build it in front of you.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={0.26} className="w-full sm:w-auto">
                <a
                  href={BOOK_DEMO_HREF}
                  className="btn-primary w-full !px-8 !py-4 !text-[15px] sm:w-auto"
                >
                  Book a demo
                  <ArrowRight size={16} />
                </a>
              </Magnetic>
              <a href="#catalyst" className="btn-ghost w-full !py-4 sm:w-auto">
                Try Isaac now
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="mt-7 text-xs text-ink-faint">
              30 minutes · Your brand, not a canned deck · 14 publishing destinations
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

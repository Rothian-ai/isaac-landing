'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { IsaacAvatar } from '@/components/isaac/IsaacAvatar'
import { Magnetic } from '@/components/motion/Magnetic'
import { Reveal } from '@/components/motion/Reveal'
import { GravityField } from '@/components/visuals/GravityField'
import { EASE } from '@/lib/motion'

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

          <h2 className="display-hero !text-[clamp(2.4rem,5.6vw,4.6rem)] text-balance">
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, ease: EASE }}
              >
                Let&rsquo;s turn every idea
              </motion.span>
            </span>
            <br />
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="gradient-text inline-block"
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, ease: EASE, delay: 0.09 }}
              >
                into a conversation.
              </motion.span>
            </span>
          </h2>

          <Reveal delay={0.2}>
            <p className="lede mx-auto mt-7 max-w-xl text-pretty">
              Connect a website, watch Isaac learn the brand, and have a full campaign in
              front of your team before the end of the afternoon.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={0.26} className="w-full sm:w-auto">
                <a
                  href="#catalyst"
                  className="btn-primary w-full !px-8 !py-4 !text-[15px] sm:w-auto"
                >
                  Start free
                  <ArrowRight size={16} />
                </a>
              </Magnetic>
              <a href="#pricing" className="btn-ghost w-full !py-4 sm:w-auto">
                Compare plans
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="mt-7 text-xs text-ink-faint">
              Free for individuals · Set up in minutes · 14 publishing destinations
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

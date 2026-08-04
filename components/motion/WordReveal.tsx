'use client'

import { motion, type Variants } from 'framer-motion'
import { Fragment } from 'react'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface WordRevealProps {
  text: string
  className?: string
  /** Words rendered with the accent gradient. */
  highlight?: string[]
  delay?: number
  once?: boolean
}

/**
 * The viewport trigger lives on the unclipped root, never on the words.
 * A word starts translated fully below its `overflow-hidden` mask, so its own
 * intersection ratio is pinned at 0 — observing it directly would mean it could
 * never satisfy a threshold, and the heading would stay invisible forever.
 */
const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({
    transition: { staggerChildren: 0.045, delayChildren: stagger },
  }),
}

const word: Variants = {
  hidden: { y: '105%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.85, ease: EASE },
  },
}

/** Kinetic typography — words rise into place under their own weight. */
export function WordReveal({
  text,
  className,
  highlight = [],
  delay = 0,
  once = true,
}: WordRevealProps) {
  const words = text.split(' ')
  const lower = highlight.map((h) => h.toLowerCase())

  return (
    <motion.span
      className={cn('inline', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      variants={container}
      custom={delay}
    >
      {words.map((w, i) => {
        const isHighlight = lower.includes(w.replace(/[^\w'-]/g, '').toLowerCase())
        return (
          <Fragment key={`${w}-${i}`}>
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className={cn('inline-block', isHighlight && 'gradient-text')}
                variants={word}
              >
                {w}
              </motion.span>
            </span>
            {/* The space lives outside the mask — inside an inline-block it collapses. */}
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </motion.span>
  )
}

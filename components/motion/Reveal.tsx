'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  variants?: Variants
  as?: 'div' | 'section' | 'li' | 'span' | 'header'
  amount?: number
}

/** Scroll-triggered entrance. One primitive, used everywhere, so the page breathes at one rhythm. */
export function Reveal({
  children,
  className,
  delay = 0,
  variants = fadeUp,
  as = 'div',
  amount,
}: RevealProps) {
  const Comp = motion[as]
  return (
    <Comp
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { once: true, amount } : VIEWPORT}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </Comp>
  )
}

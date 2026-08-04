'use client'

import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight?: string[]
  lede?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  highlight = [],
  lede,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'relative max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <Reveal>
        <span className="eyebrow">
          <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
          {eyebrow}
        </span>
      </Reveal>
      <h2 className="display-section mt-5 text-balance">
        <WordReveal text={title} highlight={highlight} />
      </h2>
      {lede ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              'lede mt-6 text-pretty',
              align === 'center' && 'mx-auto max-w-2xl'
            )}
          >
            {lede}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { IsaacMedia } from './IsaacMedia'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface IsaacAvatarProps {
  size?: number
  /** Fill the parent instead of using a fixed pixel size. */
  fluid?: boolean
  className?: string
  /** Orbital rings that turn slowly around him. */
  rings?: boolean
  /** Breathing halo — used when Isaac is "listening" or "thinking". */
  pulse?: boolean
  priority?: boolean
}

/** Circular Isaac, framed by his own small gravity system. */
export function IsaacAvatar({
  size = 96,
  fluid = false,
  className,
  rings = true,
  pulse = false,
  priority = false,
}: IsaacAvatarProps) {
  const reduced = usePrefersReducedMotion()
  const ringInset = Math.round(size * 0.03)
  const box = fluid ? { width: '100%', height: '100%' } : { width: size, height: size }
  const inner = fluid
    ? { width: '94%', height: '94%' }
    : { width: size - ringInset * 2, height: size - ringInset * 2 }

  return (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={box}
    >
      {/* Gravity glow */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full blur-xl"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.55), transparent 68%)',
        }}
      />

      {pulse && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border border-catalyst-secondary/45"
          animate={reduced ? undefined : { scale: [1, 1.42], opacity: [0.65, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {rings && (
        <motion.svg
          aria-hidden
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="50"
            cy="50"
            rx="48"
            ry="19"
            fill="none"
            stroke="rgba(129,140,248,0.55)"
            strokeWidth="0.7"
            transform="rotate(-24 50 50)"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="48"
            ry="19"
            fill="none"
            stroke="rgba(96,165,250,0.4)"
            strokeWidth="0.7"
            transform="rotate(28 50 50)"
          />
          <circle cx="94" cy="38" r="1.9" fill="#60a5fa" />
        </motion.svg>
      )}

      {/* The likeness */}
      <span
        className="relative overflow-hidden rounded-full ring-1 ring-inset ring-white/15"
        style={{
          ...inner,
          background: 'radial-gradient(circle at 50% 30%, #1e1b4b, #05080f)',
        }}
      >
        <IsaacMedia
          sizes={fluid ? '(max-width: 768px) 40vw, 220px' : `${size}px`}
          priority={priority}
        />
      </span>
    </span>
  )
}

'use client'

import Image from 'next/image'
import { ISAAC_MEDIA } from './isaac-media'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface IsaacMediaProps {
  className?: string
  sizes: string
  priority?: boolean
  /** Vertical framing override; defaults to his eyeline. */
  focalY?: string
}

/**
 * Renders whichever likeness is configured — still today, loop later — with a
 * cool grade that pulls his warm key light towards the indigo palette so he
 * sits inside the page rather than on top of it.
 */
export function IsaacMedia({
  className,
  sizes,
  priority = false,
  focalY = ISAAC_MEDIA.focalY,
}: IsaacMediaProps) {
  const reduced = usePrefersReducedMotion()
  const objectPosition = `50% ${focalY}`

  return (
    <>
      {ISAAC_MEDIA.kind === 'video' && !reduced ? (
        <video
          className={cn('h-full w-full object-cover', className)}
          style={{ objectPosition }}
          src={ISAAC_MEDIA.src}
          poster={ISAAC_MEDIA.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
      ) : (
        <Image
          src={ISAAC_MEDIA.kind === 'video' ? ISAAC_MEDIA.poster : ISAAC_MEDIA.src}
          alt=""
          aria-hidden
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', className)}
          style={{ objectPosition }}
        />
      )}

      {/* Cool grade — nudges the warm studio key towards the page's indigo.
          Kept light on purpose: push it further and his skin goes grey. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 mix-blend-color"
        style={{
          background:
            'linear-gradient(165deg, rgba(129,140,248,0.30) 0%, rgba(99,102,241,0.18) 48%, rgba(34,211,238,0.14) 100%)',
        }}
      />
      {/* Indigo rim light down the left edge, where the frame catches the page. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{
          background:
            'linear-gradient(100deg, rgba(129,140,248,0.20) 0%, transparent 34%, transparent 74%, rgba(96,165,250,0.14) 100%)',
        }}
      />
      {/* Depth: darken the lower body so type and edges stay legible. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,15,0) 38%, rgba(5,8,15,0.55) 78%, rgba(5,8,15,0.92) 100%)',
        }}
      />
    </>
  )
}

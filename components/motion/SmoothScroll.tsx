'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Lenis inertial scrolling — the whole page moves like it has mass. */
export function SmoothScroll() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.6,
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    const onAnchor = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!target) return
      const id = target.getAttribute('href')
      if (!id || id === '#') return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -90 })
    }
    document.addEventListener('click', onAnchor)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', onAnchor)
      lenis.destroy()
    }
  }, [reduced])

  return null
}

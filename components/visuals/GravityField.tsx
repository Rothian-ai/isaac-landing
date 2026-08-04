'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'

interface GravityFieldProps {
  className?: string
  /** Particle count at 1× density; scales down automatically on small screens. */
  density?: number
  /** Cursor attraction radius in px. */
  reach?: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hue: number
  base: number
}

const HUES = [
  'rgba(129,140,248,',
  'rgba(96,165,250,',
  'rgba(99,102,241,',
  'rgba(199,210,254,',
]

/**
 * Particles held in loose orbit, deflected by the cursor's mass.
 * Canvas-based so several hundred bodies cost one composited layer.
 */
export function GravityField({ className, density = 90, reach = 190 }: GravityFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let particles: Particle[] = []
    let raf = 0
    let running = true

    const pointer = { x: -9999, y: -9999, active: false }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.round(density * Math.min(1, (width * height) / (1440 * 800)))
      particles = Array.from({ length: Math.max(24, count) }, (_, i) => {
        const r = 0.6 + (((i * 37) % 100) / 100) * 1.9
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          r,
          hue: i % HUES.length,
          base: 0.18 + ((i * 53) % 60) / 100,
        }
      })
    }

    const step = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (pointer.active) {
          const dx = pointer.x - p.x
          const dy = pointer.y - p.y
          const dist2 = dx * dx + dy * dy
          if (dist2 < reach * reach && dist2 > 1) {
            const dist = Math.sqrt(dist2)
            // Inverse-square pull, capped so nothing collapses into the cursor.
            const force = Math.min(0.06, (reach - dist) / (dist * 620))
            p.vx += dx * force
            p.vy += dy * force
          }
        }

        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx
        p.y += p.vy

        if (p.x < -20) p.x = width + 20
        if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        if (p.y > height + 20) p.y = -20

        const speed = Math.min(1, Math.hypot(p.vx, p.vy) * 4)
        ctx.beginPath()
        ctx.fillStyle = `${HUES[p.hue]}${(p.base + speed * 0.5).toFixed(3)})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw connections only near the cursor — a local field, not a global web.
      if (pointer.active) {
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i]
          if (Math.hypot(a.x - pointer.x, a.y - pointer.y) > reach) continue
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (d > 92) continue
            ctx.beginPath()
            ctx.strokeStyle = `rgba(129,140,248,${(0.12 * (1 - d / 92)).toFixed(3)})`
            ctx.lineWidth = 0.6
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(step)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onPointerLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting
        if (running) {
          raf = requestAnimationFrame(step)
        } else {
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0 }
    )

    const ro = new ResizeObserver(build)

    build()
    io.observe(canvas)
    ro.observe(canvas)
    raf = requestAnimationFrame(step)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [density, reach, reduced])

  if (reduced) {
    return (
      <div
        aria-hidden
        className={cn('pointer-events-none absolute inset-0', className)}
        style={{
          backgroundImage: 'url(/backgrounds/constellation.svg)',
          backgroundSize: 'cover',
          opacity: 0.4,
        }}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}

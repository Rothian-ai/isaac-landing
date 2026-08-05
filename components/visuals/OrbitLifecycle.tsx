'use client'

import { AnimatePresence, motion, useAnimationFrame } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { IsaacAvatar } from '@/components/isaac/IsaacAvatar'
import { PIPELINE } from '@/lib/data/pipeline'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'

const VB = { w: 900, h: 620 }
const C = { x: 450, y: 310 }
const RX = 372
const RY = 228
const TILT = (-11 * Math.PI) / 180
const N = PIPELINE.length
const DWELL = 2600

function ellipse(angle: number, rx = RX, ry = RY) {
  const x = Math.cos(angle) * rx
  const y = Math.sin(angle) * ry
  return {
    x: C.x + x * Math.cos(TILT) - y * Math.sin(TILT),
    y: C.y + x * Math.sin(TILT) + y * Math.cos(TILT),
  }
}

const NODE_ANGLES = Array.from({ length: N }, (_, i) => (i / N) * Math.PI * 2 - Math.PI / 2)
const NODES = NODE_ANGLES.map((a) => ellipse(a))

/** Elliptical arc path between two consecutive stage nodes. */
function arcBetween(i: number) {
  const steps = 14
  const a0 = NODE_ANGLES[i]
  const a1 = NODE_ANGLES[(i + 1) % N] + (i === N - 1 ? Math.PI * 2 : 0)
  const pts = Array.from({ length: steps + 1 }, (_, s) =>
    ellipse(a0 + ((a1 - a0) * s) / steps)
  )
  return pts
    .map((p, s) => `${s === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ')
}

const ARCS = Array.from({ length: N }, (_, i) => arcBetween(i))

export function OrbitLifecycle({ className }: { className?: string }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const cometRef = useRef<SVGCircleElement>(null)
  const glowRef = useRef<SVGCircleElement>(null)
  const progress = useRef(0)

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % N), DWELL)
    return () => window.clearInterval(id)
  }, [paused])

  useAnimationFrame((_, delta) => {
    if (reduced || paused) return
    // One full orbit per full cycle through every stage.
    progress.current = (progress.current + delta / (DWELL * N)) % 1
    const p = ellipse(progress.current * Math.PI * 2 - Math.PI / 2)
    cometRef.current?.setAttribute('cx', String(p.x))
    cometRef.current?.setAttribute('cy', String(p.y))
    glowRef.current?.setAttribute('cx', String(p.x))
    glowRef.current?.setAttribute('cy', String(p.y))
  })

  const stage = PIPELINE[active]

  return (
    <div
      className={cn('relative w-full', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ---------------- Desktop / tablet: orbital system ---------------- */}
      <div className="relative hidden aspect-[900/620] w-full md:block">
        <svg
          viewBox={`0 0 ${VB.w} ${VB.h}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <radialGradient id="ol-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#c7d2fe" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ol-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#60a5fa" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.06" />
            </linearGradient>
            <filter id="ol-blur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          {/* Outer decorative orbits */}
          <g
            fill="none"
            stroke="url(#ol-ring)"
            className={reduced ? undefined : 'origin-center'}
            style={
              reduced
                ? undefined
                : {
                    animation: 'orbit-spin 90s linear infinite',
                    transformOrigin: '450px 310px',
                  }
            }
          >
            <ellipse
              cx={C.x}
              cy={C.y}
              rx={RX + 86}
              ry={RY + 44}
              strokeWidth="1"
              opacity="0.5"
            />
            <ellipse
              cx={C.x}
              cy={C.y}
              rx={RX + 30}
              ry={RY + 132}
              strokeWidth="0.9"
              opacity="0.32"
              strokeDasharray="3 10"
            />
          </g>

          {/* Main orbit */}
          <ellipse
            cx={C.x}
            cy={C.y}
            rx={RX}
            ry={RY}
            fill="none"
            stroke="url(#ol-ring)"
            strokeWidth="1.4"
            transform={`rotate(${(TILT * 180) / Math.PI} ${C.x} ${C.y})`}
          />

          {/* Traversed segments light up behind the comet */}
          {ARCS.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke={PIPELINE[i].hue}
              strokeWidth="2"
              strokeLinecap="round"
              initial={false}
              animate={{ opacity: i <= active ? 0.62 : 0.06 }}
              transition={{ duration: 0.7, ease: EASE }}
            />
          ))}

          {/* Spokes from core to each stage */}
          {NODES.map((n, i) => (
            <motion.line
              key={i}
              x1={C.x}
              y1={C.y}
              x2={n.x}
              y2={n.y}
              stroke={PIPELINE[i].hue}
              strokeWidth="1"
              initial={false}
              animate={{ opacity: i === active ? 0.5 : 0.07 }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          ))}

          {/* Core — Isaac sits here as HTML, so only the field is drawn */}
          <circle cx={C.x} cy={C.y} r="96" fill="url(#ol-core)" opacity="0.55" />
          {/* Scale, not `r` — animating the attribute leaves it undefined
              between repeat cycles and the browser rejects the frame. */}
          <motion.circle
            cx={C.x}
            cy={C.y}
            r={66}
            fill="none"
            stroke="#a5b4fc"
            strokeOpacity="0.5"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={reduced ? undefined : { scale: [1, 104 / 66], opacity: [0.5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: EASE }}
          />

          {/* Comet */}
          {!reduced && (
            <>
              <circle
                ref={glowRef}
                r="16"
                fill="#818cf8"
                opacity="0.5"
                filter="url(#ol-blur)"
              />
              <circle ref={cometRef} r="4.6" fill="#ffffff" />
            </>
          )}
        </svg>

        {/* Stage nodes as HTML for crisp type */}
        {NODES.map((n, i) => {
          const isActive = i === active
          const s = PIPELINE[i]
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${s.label}`}
              aria-pressed={isActive}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(n.x / VB.w) * 100}%`, top: `${(n.y / VB.h) * 100}%` }}
            >
              <motion.span
                className={cn(
                  'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-colors duration-500',
                  isActive
                    ? 'border-white/25 text-white'
                    : 'border-white/10 text-ink-muted group-hover:text-ink'
                )}
                animate={{
                  backgroundColor: isActive ? `${s.hue}26` : 'rgba(255,255,255,0.035)',
                  scale: isActive ? 1.06 : 1,
                  boxShadow: isActive
                    ? `0 0 0 1px ${s.hue}55, 0 14px 40px -18px ${s.hue}`
                    : '0 0 0 0 rgba(0,0,0,0)',
                }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.hue, opacity: isActive ? 1 : 0.45 }}
                />
                <span className="whitespace-nowrap">{s.label}</span>
              </motion.span>
            </button>
          )
        })}

        {/* Isaac at the centre — everything else is in orbit around him. */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 w-[17%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative aspect-square">
            <IsaacAvatar fluid rings={false} priority />
          </div>
        </div>

        {/* Core readout — sits clear of his portrait */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 w-[268px] -translate-x-1/2 pt-[10.5%] text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="font-mono text-2xs uppercase tracking-[0.28em] text-catalyst-secondary/90">
                {stage.kicker}
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white">
                {stage.label}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                {stage.artifacts.slice(0, 3).map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-2xs text-ink-muted"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ---------------- Mobile: the same sequence as a vertical flow ---------------- */}
      <div className="mb-7 flex flex-col items-center md:hidden">
        <IsaacAvatar size={124} pulse priority />
        <p className="mt-4 font-mono text-2xs uppercase tracking-[0.24em] text-catalyst-secondary/90">
          Isaac orchestrates
        </p>
      </div>

      <ol
        className="relative space-y-2 md:hidden"
        aria-label="How Isaac orchestrates a campaign"
      >
        <span
          aria-hidden
          className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-catalyst-secondary/50 via-catalyst-accent/30 to-transparent"
        />
        {PIPELINE.map((s, i) => {
          const isActive = i === active
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={cn(
                  'relative flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-500',
                  isActive
                    ? 'border-white/15 bg-white/[0.06]'
                    : 'border-transparent bg-transparent'
                )}
              >
                <span className="relative mt-0.5 flex h-[13px] w-[13px] shrink-0 items-center justify-center">
                  <motion.span
                    className="absolute inset-0 rounded-full"
                    animate={{
                      backgroundColor: isActive ? s.hue : 'rgba(148,163,184,0.3)',
                      scale: isActive ? 1 : 0.6,
                    }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span
                      className={cn(
                        'text-sm font-medium transition-colors',
                        isActive ? 'text-white' : 'text-ink-muted'
                      )}
                    >
                      {s.label}
                    </span>
                    <span className="font-mono text-2xs uppercase tracking-widest text-catalyst-secondary/70">
                      {s.kicker}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        className="block overflow-hidden text-xs leading-relaxed text-ink-muted"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 6 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        {s.detail}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

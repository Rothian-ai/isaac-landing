'use client'

import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { PIPELINE, type PipelineStage } from '@/lib/data/pipeline'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

function StageBlock({
  stage,
  index,
  onEnter,
  active,
}: {
  stage: PipelineStage
  index: number
  onEnter: (i: number) => void
  active: boolean
}) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { amount: 0.6, margin: '-25% 0px -25% 0px' })

  useEffect(() => {
    if (inView) onEnter(index)
  }, [inView, index, onEnter])

  return (
    <li
      ref={ref}
      className="relative border-l border-white/[0.07] py-10 pl-8 first:pt-0 last:pb-0 lg:py-16 lg:pl-12"
    >
      <motion.span
        aria-hidden
        className="absolute -left-[5px] top-12 h-2.5 w-2.5 rounded-full lg:top-[4.6rem]"
        animate={{
          backgroundColor: active ? stage.hue : 'rgba(148,163,184,0.28)',
          boxShadow: active ? `0 0 0 5px ${stage.hue}22` : '0 0 0 0 transparent',
          scale: active ? 1.15 : 1,
        }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <motion.span
        aria-hidden
        className="absolute -left-px top-0 w-px"
        style={{ backgroundColor: stage.hue }}
        animate={{ height: active ? '100%' : '0%', opacity: active ? 0.5 : 0 }}
        transition={{ duration: 0.7, ease: EASE }}
      />

      <motion.div
        animate={{ opacity: active ? 1 : 0.42 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint">
            Law {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className="font-mono text-2xs uppercase tracking-[0.24em]"
            style={{ color: stage.hue }}
          >
            {stage.kicker}
          </span>
        </div>
        <h3 className="display-sub mt-3">{stage.label}</h3>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-muted text-pretty">
          {stage.detail}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {stage.artifacts.map((a) => (
            <li key={a}>
              <span className="chip !text-[11px]">{a}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  )
}

/** Schematic that re-forms for the active stage — the engine, drawn. */
function EngineDiagram({ index }: { index: number }) {
  const stage = PIPELINE[index]
  const total = PIPELINE.length

  return (
    <div className="app-surface relative aspect-square w-full overflow-hidden p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'url(/backgrounds/gravity-well.svg)',
          backgroundSize: 'cover',
        }}
      />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="eg-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={stage.hue} stopOpacity="0.85" />
            <stop offset="100%" stopColor={stage.hue} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* concentric field rings */}
        {[60, 100, 140, 180].map((r, i) => (
          <motion.circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            fill="none"
            stroke={stage.hue}
            strokeWidth="0.9"
            initial={false}
            animate={{ opacity: 0.32 - i * 0.06, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ transformOrigin: '200px 200px' }}
          />
        ))}

        {/* stage markers around the field */}
        {PIPELINE.map((s, i) => {
          const a = (i / total) * Math.PI * 2 - Math.PI / 2
          const r = 158
          const x = 200 + Math.cos(a) * r
          const y = 200 + Math.sin(a) * r
          const isActive = i === index
          return (
            <g key={s.id}>
              <motion.line
                x1="200"
                y1="200"
                x2={x}
                y2={y}
                stroke={s.hue}
                strokeWidth={isActive ? 1.6 : 0.7}
                initial={false}
                animate={{ opacity: isActive ? 0.65 : 0.11 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <motion.circle
                cx={x}
                cy={y}
                initial={false}
                animate={{
                  r: isActive ? 7 : 3,
                  fill: s.hue,
                  opacity: isActive ? 1 : 0.35,
                }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </g>
          )
        })}

        <circle cx="200" cy="200" r="86" fill="url(#eg-core)" opacity="0.55" />
        <motion.circle
          cx="200"
          cy="200"
          initial={false}
          animate={{ r: [22, 52], opacity: [0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: EASE }}
          fill="none"
          stroke={stage.hue}
          strokeWidth="1"
        />
        <circle cx="200" cy="200" r="13" fill="#e0e7ff" />
      </svg>

      <div className="absolute inset-x-6 bottom-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.42, ease: EASE }}
            className="app-panel !bg-void-200/70 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
                Active law
              </span>
              <span className="font-mono text-2xs" style={{ color: stage.hue }}>
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-1.5 font-display text-lg font-medium text-white">
              {stage.label}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: stage.hue }}
                initial={{ width: 0 }}
                animate={{ width: `${((index + 1) / total) * 100}%` }}
                transition={{ duration: 0.8, ease: EASE }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function GravityEngine() {
  const [active, setActive] = useState(0)

  return (
    <section id="engine" className="section relative">
      <div className="container relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-secondary" />
              The Marketing Gravity Engine
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Eight laws. One system. Every idea falls into place."
              highlight={['laws']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mt-6 max-w-2xl text-pretty">
              Isaac does not run these as steps in a checklist. They are a closed system —
              each one feeding the next, the last one feeding the first. Observation becomes
              strategy, strategy becomes motion, motion becomes evidence, evidence becomes
              better observation.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <EngineDiagram index={active} />
            </div>
          </div>

          {/* Mobile diagram — compact, above the list */}
          <div className="mx-auto w-full max-w-sm lg:hidden">
            <EngineDiagram index={active} />
          </div>

          <ol className={cn('relative')}>
            {PIPELINE.map((s, i) => (
              <StageBlock
                key={s.id}
                stage={s}
                index={i}
                active={i === active}
                onEnter={setActive}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

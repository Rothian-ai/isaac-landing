'use client'

import { motion, useInView } from 'framer-motion'
import { Image as ImageIcon, Layers, RefreshCw, Sparkles, Wand2 } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AppChrome } from './AppChrome'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const STREAM =
  'We spent eleven months on a problem most people had stopped noticing. The barrier does not need more actives — it needs fewer, delivered properly. Here is what we found, and what we changed because of it.'

const VARIANTS = [
  { id: 'instagram', chars: 284, tags: 7 },
  { id: 'linkedin', chars: 612, tags: 4 },
  { id: 'tiktok', chars: 148, tags: 5 },
  { id: 'twitter', chars: 231, tags: 1 },
]

const SCORES = [
  { label: 'Engagement', value: 88 },
  { label: 'Brand alignment', value: 94 },
  { label: 'Clarity', value: 91 },
  { label: 'Call to action', value: 79 },
]

/** Types the caption in as though it were streaming from the generation endpoint. */
function useTypewriter(text: string, active: boolean, speed = 18) {
  const [out, setOut] = useState('')
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!active) return
    if (reduced) {
      setOut(text)
      return
    }
    let i = 0
    const id = window.setInterval(() => {
      i += 2
      setOut(text.slice(0, i))
      if (i >= text.length) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [text, active, speed, reduced])

  return out
}

export function StudioMockup() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const typed = useTypewriter(STREAM, inView)
  const done = typed.length >= STREAM.length

  return (
    <div ref={ref}>
      <AppChrome
        active="campaigns"
        title="Barrier Serum — Launch Arc"
        subtitle="Content phase · post 01 of 12 · streaming"
        actions={
          <span className="flex items-center gap-1.5 rounded-lg border border-catalyst-secondary/25 bg-catalyst-primary/12 px-2.5 py-1.5 text-[10px] text-catalyst-secondary">
            <Sparkles size={11} />
            Generating
          </span>
        }
      >
        {/* phase rail */}
        <div className="mb-3 flex items-center gap-2">
          {[
            { id: 'content', label: 'Content', icon: Wand2, state: 'active' },
            { id: 'images', label: 'Images', icon: ImageIcon, state: 'next' },
            { id: 'publish', label: 'Publish', icon: Layers, state: 'next' },
          ].map((p, i) => {
            const Icon = p.icon
            return (
              <div key={p.id} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    'flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px]',
                    p.state === 'active'
                      ? 'border-catalyst-secondary/40 bg-catalyst-primary/15 text-white'
                      : 'border-white/[0.07] text-ink-faint'
                  )}
                >
                  <Icon size={11} />
                  {p.label}
                </span>
                {i < 2 && <span className="h-px flex-1 bg-white/[0.07]" />}
              </div>
            )
          })}
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr]">
          {/* Streaming caption */}
          <div className="space-y-3">
            <div className="app-panel">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                  Post 01 · Awareness · bold claim
                </span>
                <span className="ml-auto font-mono text-[9px] text-catalyst-secondary">
                  {done ? 'complete' : `${typed.length}/${STREAM.length}`}
                </span>
              </div>
              <p className="mt-2.5 min-h-[76px] text-[12.5px] leading-relaxed text-white">
                {typed}
                {!done && (
                  <motion.span
                    className="ml-0.5 inline-block h-[13px] w-[2px] translate-y-[2px] bg-catalyst-secondary"
                    animate={{ opacity: [1, 0.15, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                )}
              </p>
              <motion.p
                className="mt-2 text-[11px] text-catalyst-accent/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: done ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              >
                #barrierrepair #skinbarrier #formulation #slowmade
              </motion.p>
            </div>

            {/* Variant strip */}
            <div className="app-panel">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                Platform variants — generated independently
              </p>
              <ul className="mt-2.5 grid grid-cols-2 gap-2">
                {VARIANTS.map((v, i) => (
                  <motion.li
                    key={v.id}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-1.5"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.45, ease: EASE }}
                  >
                    <PlatformGlyph id={v.id} size={13} />
                    <span className="text-[10px] capitalize text-white">
                      {v.id === 'twitter' ? 'X' : v.id}
                    </span>
                    <span className="ml-auto font-mono text-[8.5px] text-ink-faint">
                      {v.chars} ch · {v.tags} tags
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image generation + quality */}
          <div className="space-y-3">
            <div className="app-panel">
              <div className="flex items-center gap-2">
                <ImageIcon size={11} className="text-catalyst-secondary" />
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                  Image experiments
                </p>
                <RefreshCw size={10} className="ml-auto text-ink-faint" />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {['post-01', 'post-03', 'post-07'].map((n, i) => (
                  <motion.div
                    key={n}
                    className={cn(
                      'relative aspect-square overflow-hidden rounded-lg border',
                      i === 1 ? 'border-catalyst-secondary/60' : 'border-white/[0.08]'
                    )}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.4 + i * 0.12, duration: 0.5, ease: EASE }}
                  >
                    <Image
                      src={`/mockups/${n}.svg`}
                      alt=""
                      fill
                      sizes="80px"
                      loading="lazy"
                      className="object-cover"
                    />
                    <span className="absolute bottom-1 left-1 rounded bg-black/55 px-1 font-mono text-[7px] text-white backdrop-blur-sm">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {i === 1 && (
                      <span className="absolute right-1 top-1 rounded bg-catalyst-primary px-1 text-[7px] text-white">
                        selected
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
              <p className="mt-2 text-[9.5px] leading-relaxed text-ink-faint">
                Editorial product still, soft raking light, shallow depth of field, brand
                neutrals.
              </p>
            </div>

            <div className="app-panel">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                Quality score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold text-white">89</span>
                <span className="text-[10px] text-catalyst-emerald">
                  above brand baseline
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {SCORES.map((s, i) => (
                  <li key={s.label} className="flex items-center gap-2">
                    <span className="w-24 shrink-0 text-[9.5px] text-ink-muted">
                      {s.label}
                    </span>
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.span
                        className="block h-full rounded-full bg-catalyst-gradient"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.value}%` }}
                        viewport={VIEWPORT}
                        transition={{ delay: 0.3 + i * 0.09, duration: 0.8, ease: EASE }}
                      />
                    </span>
                    <span className="w-5 shrink-0 text-right font-mono text-[8.5px] text-ink-faint">
                      {s.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AppChrome>
    </div>
  )
}

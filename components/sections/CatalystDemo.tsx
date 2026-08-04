'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CornerDownLeft,
  Layers,
  Loader2,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { IsaacAvatar } from '@/components/isaac/IsaacAvatar'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { SEED_IDEAS, synthesize, type SynthResult } from '@/lib/data/catalyst'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Phase = 'idle' | 'thinking' | 'ready'

const THINKING_STEPS = [
  'Reading Brand DNA — tone, archetype, positioning',
  'Inferring campaign type, goals and audience',
  'Planning the narrative arc across six posts',
  'Distributing product features across the arc',
  'Writing captions, hashtags and image prompts',
  'Generating platform variants from scratch',
  'Resolving the schedule against your best windows',
  'Forecasting reach from ninety days of history',
]

const TABS = [
  { id: 'strategy', label: 'Strategy', icon: Target },
  { id: 'content', label: 'Content', icon: Sparkles },
  { id: 'variants', label: 'Variants', icon: Layers },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'forecast', label: 'Forecast', icon: BarChart3 },
] as const

type TabId = (typeof TABS)[number]['id']

export function CatalystDemo() {
  const [idea, setIdea] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [step, setStep] = useState(0)
  const [result, setResult] = useState<SynthResult | null>(null)
  const [tab, setTab] = useState<TabId>('strategy')
  const [selectedPost, setSelectedPost] = useState(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const run = useCallback((raw: string) => {
    const value = raw.trim() || SEED_IDEAS[0]
    clearTimers()
    setIdea(value)
    setPhase('thinking')
    setStep(0)
    setResult(null)
    setTab('strategy')
    setSelectedPost(0)

    THINKING_STEPS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setStep(i + 1), 240 + i * 300))
    })
    timers.current.push(
      window.setTimeout(
        () => {
          setResult(synthesize(value))
          setPhase('ready')
        },
        240 + THINKING_STEPS.length * 300 + 320
      )
    )
  }, [])

  const reset = () => {
    clearTimers()
    setPhase('idle')
    setResult(null)
    setIdea('')
  }

  const progress = useMemo(() => Math.min(1, step / THINKING_STEPS.length), [step])

  return (
    <section id="catalyst" className="section relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(99,102,241,0) 70%)',
        }}
      />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
              Try Isaac
            </span>
          </Reveal>
          <h2 className="display-section mt-5 text-balance">
            <WordReveal
              text="Give Isaac one sentence. Watch a campaign assemble."
              highlight={['assemble.']}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              This is a simulation of the real pipeline — the same stages, the same
              artefacts, running entirely in your browser.
            </p>
          </Reveal>
        </div>

        {/* -------------------------------- Input -------------------------------- */}
        <Reveal delay={0.15} className="mx-auto mt-12 max-w-3xl">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              run(idea)
            }}
            className="glass edge-light relative flex flex-col gap-3 p-2.5 sm:flex-row sm:items-center"
          >
            <label htmlFor="catalyst-idea" className="sr-only">
              Describe a marketing idea
            </label>
            <div className="flex flex-1 items-center gap-3 px-3 py-2">
              <Sparkles size={16} className="shrink-0 text-catalyst-secondary" />
              <input
                id="catalyst-idea"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Launch our new skincare line"
                autoComplete="off"
                className="w-full bg-transparent text-[15px] text-white placeholder:text-ink-faint focus:outline-none"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0 !py-3">
              {phase === 'thinking' ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Thinking
                </>
              ) : (
                <>
                  Catalyse
                  <CornerDownLeft size={14} />
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
              Or try
            </span>
            {SEED_IDEAS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => run(s)}
                className="chip transition-colors duration-300 hover:border-catalyst-secondary/45 hover:text-white"
              >
                {s}
              </button>
            ))}
          </div>
        </Reveal>

        {/* -------------------------------- Output -------------------------------- */}
        <div className="mx-auto mt-10 max-w-6xl">
          {/* One keyed child so `mode="wait"` can hand off cleanly between phases. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {phase === 'idle' && (
                <div className="app-surface flex min-h-[300px] flex-col items-center justify-center gap-4 p-10 text-center">
                  <IsaacAvatar size={92} pulse />
                  <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                    Isaac is listening. Describe a campaign the way you would say it out
                    loud — the messier the better.
                  </p>
                </div>
              )}

              {phase === 'thinking' && (
                <div className="app-surface min-h-[300px] p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <IsaacAvatar size={36} rings={false} pulse />
                    <p className="font-mono text-2xs uppercase tracking-[0.24em] text-catalyst-secondary">
                      Isaac is thinking
                    </p>
                    <span className="ml-auto font-mono text-2xs text-ink-faint">
                      {Math.round(progress * 100)}%
                    </span>
                  </div>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-catalyst-gradient"
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  </div>

                  <ul className="mt-7 space-y-2.5">
                    {THINKING_STEPS.map((s, i) => {
                      const done = i < step
                      const current = i === step
                      return (
                        <motion.li
                          key={s}
                          className="flex items-center gap-3"
                          animate={{ opacity: done ? 1 : current ? 0.85 : 0.28 }}
                          transition={{ duration: 0.4 }}
                        >
                          <span
                            className={cn(
                              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500',
                              done
                                ? 'border-catalyst-emerald/50 bg-catalyst-emerald/15 text-catalyst-emerald'
                                : current
                                  ? 'border-catalyst-secondary/60 bg-catalyst-primary/15 text-catalyst-secondary'
                                  : 'border-white/10 text-transparent'
                            )}
                          >
                            {done ? (
                              <Check size={11} strokeWidth={3} />
                            ) : current ? (
                              <Loader2 size={11} className="animate-spin" />
                            ) : (
                              <span className="h-1 w-1 rounded-full bg-white/25" />
                            )}
                          </span>
                          <span
                            className={cn(
                              'text-sm transition-colors duration-500',
                              done
                                ? 'text-ink-muted'
                                : current
                                  ? 'text-white'
                                  : 'text-ink-faint'
                            )}
                          >
                            {s}
                          </span>
                        </motion.li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {phase === 'ready' && result && (
                <div className="app-surface overflow-hidden">
                  {/* Result header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] p-5 sm:px-7">
                    <div className="min-w-0">
                      <p className="font-mono text-2xs uppercase tracking-[0.22em] text-catalyst-secondary">
                        Campaign generated
                      </p>
                      <h3 className="mt-1 truncate font-display text-lg font-medium text-white">
                        {result.campaignName}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="chip-accent !text-[11px]">6 posts</span>
                      <span className="chip !text-[11px]">4 channels</span>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-[11px] text-ink-muted transition-colors hover:border-white/25 hover:text-white"
                      >
                        <RotateCcw size={11} />
                        Reset
                      </button>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div
                    role="tablist"
                    aria-label="Generated campaign"
                    className="no-scrollbar flex gap-1 overflow-x-auto border-b border-white/[0.07] px-3 sm:px-5"
                  >
                    {TABS.map((t) => {
                      const Icon = t.icon
                      const isActive = tab === t.id
                      return (
                        <button
                          key={t.id}
                          role="tab"
                          aria-selected={isActive}
                          type="button"
                          onClick={() => setTab(t.id)}
                          className={cn(
                            'relative flex shrink-0 items-center gap-2 px-3.5 py-3 text-sm transition-colors duration-300',
                            isActive ? 'text-white' : 'text-ink-muted hover:text-ink'
                          )}
                        >
                          <Icon size={14} />
                          {t.label}
                          {isActive && (
                            <motion.span
                              layoutId="catalyst-tab"
                              className="absolute inset-x-2 bottom-0 h-px bg-catalyst-gradient"
                              transition={{ duration: 0.4, ease: EASE }}
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  <div className="p-5 sm:p-7">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        {tab === 'strategy' && <StrategyPanel result={result} />}
                        {tab === 'content' && (
                          <ContentPanel
                            result={result}
                            selected={selectedPost}
                            onSelect={setSelectedPost}
                          />
                        )}
                        {tab === 'variants' && <VariantsPanel result={result} />}
                        {tab === 'schedule' && <SchedulePanel result={result} />}
                        {tab === 'forecast' && <ForecastPanel result={result} />}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ panels */

function Confidence({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-1 w-14 overflow-hidden rounded-full bg-white/[0.08]">
        <motion.span
          className="block h-full rounded-full bg-catalyst-gradient"
          initial={{ width: 0 }}
          animate={{ width: `${value * 100}%` }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </span>
      <span className="font-mono text-2xs text-ink-faint">{Math.round(value * 100)}%</span>
    </span>
  )
}

function StrategyPanel({ result }: { result: SynthResult }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <dl className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] sm:grid-cols-2">
        {result.strategy.map((f) => (
          <div key={f.label} className="bg-white/[0.022] p-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-faint">
                {f.label}
              </dt>
              <Confidence value={f.confidence} />
            </div>
            <dd className="mt-2 text-sm leading-relaxed text-white">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="app-panel flex flex-col justify-between">
        <div>
          <p className="font-mono text-2xs uppercase tracking-[0.2em] text-catalyst-secondary">
            Narrative arc
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-white">{result.arc}</p>
        </div>
        <ol className="mt-6 space-y-2">
          {result.posts.map((p, i) => (
            <motion.li
              key={p.order}
              className="flex items-center gap-2.5"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE }}
            >
              <span className="font-mono text-2xs text-ink-faint">
                {String(p.order).padStart(2, '0')}
              </span>
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span className="text-xs capitalize text-ink-muted">
                {p.role.replace('_', ' ')}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function ContentPanel({
  result,
  selected,
  onSelect,
}: {
  result: SynthResult
  selected: number
  onSelect: (i: number) => void
}) {
  const post = result.posts[selected]
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:max-h-[340px] lg:flex-col lg:overflow-y-auto">
        {result.posts.map((p, i) => (
          <li key={p.order} className="shrink-0 lg:shrink">
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={i === selected}
              className={cn(
                'flex w-56 items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-300 lg:w-full',
                i === selected
                  ? 'border-catalyst-secondary/40 bg-catalyst-primary/12'
                  : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
              )}
            >
              <Image
                src={p.thumb}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 shrink-0 rounded-lg object-cover"
              />
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium text-white">
                  {p.theme}
                </span>
                <span className="mt-0.5 block font-mono text-2xs capitalize text-ink-faint">
                  {p.role.replace('_', ' ')} · {p.hook.replace('_', ' ')}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence mode="wait">
        <motion.article
          key={post.order}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="app-panel"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip-accent !text-[11px] capitalize">{post.postType}</span>
            <span className="chip !text-[11px] capitalize">CTA · {post.cta}</span>
            <span className="chip !text-[11px]">Quality {post.quality}</span>
            <span className="ml-auto flex items-center gap-1.5">
              {post.platforms.map((id) => (
                <PlatformGlyph key={id} id={id} size={14} />
              ))}
            </span>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-white">{post.caption}</p>

          <p className="mt-3 text-sm text-catalyst-accent/90">{post.hashtags.join('  ')}</p>

          <div className="mt-5 flex gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
            <Image
              src={post.thumb}
              alt="Generated visual concept"
              width={72}
              height={72}
              loading="lazy"
              className="shrink-0 rounded-lg object-cover"
              style={{ width: 72, height: 72 }}
            />
            <div className="min-w-0">
              <p className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-faint">
                Image prompt
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {post.imagePrompt}
              </p>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}

function VariantsPanel({ result }: { result: SynthResult }) {
  return (
    <>
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-ink-muted">
        Each variant is generated independently against that platform&rsquo;s own rules —
        caption length, hashtag strategy, hook style and call to action. Nothing here is a
        rewrite of anything else.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {result.variants.map((v, i) => (
          <motion.li
            key={v.platform}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
            className="edge-light app-panel flex flex-col"
          >
            <div className="flex items-center gap-2.5">
              <PlatformGlyph id={v.platform} size={17} />
              <span className="text-sm font-medium capitalize text-white">
                {v.platform === 'twitter' ? 'X' : v.platform}
              </span>
              <span className="ml-auto font-mono text-2xs text-ink-faint">variant</span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink">{v.caption}</p>
            <p className="mt-2.5 text-xs text-catalyst-accent/90">
              {v.hashtags.join('  ')}
            </p>
            <p className="mt-3 border-t border-white/[0.07] pt-2.5 text-2xs text-ink-faint">
              {v.note}
            </p>
          </motion.li>
        ))}
      </ul>
    </>
  )
}

function SchedulePanel({ result }: { result: SynthResult }) {
  return (
    <>
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-ink-muted">
        Slotted against the windows that have historically performed for this audience, in
        the workspace timezone, ready to drag anywhere on the editorial calendar.
      </p>
      <ol className="space-y-px overflow-hidden rounded-xl border border-white/[0.07]">
        {result.posts.map((p, i) => (
          <motion.li
            key={p.order}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-white/[0.022] px-4 py-3 transition-colors duration-300 hover:bg-white/[0.05]"
          >
            <span className="w-20 shrink-0 font-mono text-2xs text-catalyst-secondary">
              {p.day}
            </span>
            <span className="w-12 shrink-0 font-mono text-2xs text-ink-faint">
              {p.time}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-white">{p.theme}</span>
            <span className="flex items-center gap-1.5">
              {p.platforms.map((id) => (
                <PlatformGlyph key={id} id={id} size={13} />
              ))}
            </span>
            <span className="chip !px-2 !py-0.5 !text-[10px] capitalize">{p.postType}</span>
          </motion.li>
        ))}
      </ol>
    </>
  )
}

function ForecastPanel({ result }: { result: SynthResult }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07]">
        {result.forecast.map((f, i) => (
          <motion.li
            key={f.label}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
            className="bg-white/[0.022] p-4"
          >
            <p className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-faint">
              {f.label}
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-white">{f.value}</p>
            <p className="mt-1 text-2xs text-catalyst-emerald">{f.delta}</p>
          </motion.li>
        ))}
      </ul>

      <div className="app-panel flex flex-col justify-between">
        <div>
          <p className="font-mono text-2xs uppercase tracking-[0.2em] text-catalyst-secondary">
            What happens next
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Once the campaign runs, analytics sync back from each platform on a schedule.
            Isaac scores every post and every creative variant, then returns with a ranked
            set of moves — scale, regenerate, sharpen or wait.
          </p>
        </div>
        <a href="#learning" className="btn-ghost mt-6 justify-center !py-2.5">
          See continuous learning
          <ArrowRight size={14} />
        </a>
      </div>
    </div>
  )
}

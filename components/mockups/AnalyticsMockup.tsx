'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Lightbulb, Sparkles, TrendingUp } from 'lucide-react'
import { AppChrome } from './AppChrome'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { KPIS, PLATFORM_MIX, SERIES, SUGGESTIONS } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const W = 560
const H = 150

function areaPath(values: number[], max: number) {
  const step = W / (values.length - 1)
  const pts = values.map((v, i) => [i * step, H - (v / max) * H])
  const line = pts
    .map(([x, y], i) => {
      if (i === 0) return `M${x.toFixed(1)},${y.toFixed(1)}`
      const [px, py] = pts[i - 1]
      const cx = (px + x) / 2
      return `C${cx.toFixed(1)},${py.toFixed(1)} ${cx.toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  return { line, area: `${line} L${W},${H} L0,${H} Z` }
}

const PRIORITY: Record<string, string> = {
  high: 'border-catalyst-rose/30 bg-catalyst-rose/10 text-catalyst-rose',
  medium: 'border-catalyst-amber/30 bg-catalyst-amber/10 text-catalyst-amber',
  low: 'border-white/12 bg-white/[0.04] text-ink-muted',
}

export function AnalyticsMockup() {
  const maxReach = Math.max(...SERIES.map((s) => s.reach)) * 1.12
  const reach = areaPath(
    SERIES.map((s) => s.reach),
    maxReach
  )
  const eng = areaPath(
    SERIES.map((s) => s.engagements * 12),
    maxReach
  )

  return (
    <AppChrome
      active="reports"
      title="Reports — Analytics"
      subtitle="Synced from every connected platform · last 90 days"
      actions={
        <span className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-ink-faint">
          <TrendingUp size={11} />
          90 days
        </span>
      }
    >
      <div className="space-y-3">
        {/* KPI row */}
        <ul className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] sm:grid-cols-4">
          {KPIS.map((k, i) => (
            <motion.li
              key={k.id}
              className="bg-white/[0.022] p-3"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
                {k.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold text-white">
                {k.value}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-catalyst-emerald">
                <ArrowUpRight size={10} />
                {k.delta}
              </p>
            </motion.li>
          ))}
        </ul>

        <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          {/* Chart */}
          <div className="app-panel">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                Reach vs engagement
              </p>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[9px] text-ink-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-catalyst-secondary" />
                  Reach
                </span>
                <span className="flex items-center gap-1 text-[9px] text-ink-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-catalyst-emerald" />
                  Engagement
                </span>
              </div>
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-[150px] w-full"
              preserveAspectRatio="none"
              role="img"
              aria-label="Reach and engagement rising over twelve weeks"
            >
              <defs>
                <linearGradient id="am-reach" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="am-eng" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75].map((t) => (
                <line
                  key={t}
                  x1="0"
                  x2={W}
                  y1={H * t}
                  y2={H * t}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
              ))}

              <motion.path
                d={reach.area}
                fill="url(#am-reach)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.5, duration: 0.9 }}
              />
              <motion.path
                d={reach.line}
                fill="none"
                stroke="#818cf8"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <motion.path
                d={eng.area}
                fill="url(#am-eng)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.7, duration: 0.9 }}
              />
              <motion.path
                d={eng.line}
                fill="none"
                stroke="#34d399"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
              />
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[8px] text-ink-faint">
              {SERIES.filter((_, i) => i % 2 === 0).map((s) => (
                <span key={s.week}>{s.week}</span>
              ))}
            </div>
          </div>

          {/* Platform mix */}
          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Reach share by platform
            </p>
            <ul className="mt-3 space-y-2.5">
              {PLATFORM_MIX.map((p, i) => (
                <li key={p.platform} className="flex items-center gap-2">
                  <PlatformGlyph id={p.platform} size={12} />
                  <span className="w-16 shrink-0 text-[10px] text-ink-muted">
                    {p.label}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.span
                      className="block h-full rounded-full"
                      style={{ backgroundColor: p.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.share * 2.6}%` }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: EASE }}
                    />
                  </span>
                  <span className="w-7 shrink-0 text-right font-mono text-[9px] text-ink-faint">
                    {p.share}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Optimisation suggestions */}
        <div className="app-panel">
          <div className="flex items-center gap-2">
            <Lightbulb size={12} className="text-catalyst-amber" />
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Isaac recommends
            </p>
            <span className="ml-auto flex items-center gap-1 text-[9px] text-catalyst-secondary">
              <Sparkles size={9} />
              ranked by priority
            </span>
          </div>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((s, i) => (
              <motion.li
                key={s.label}
                className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.08, duration: 0.45, ease: EASE }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-white">{s.label}</span>
                  <span
                    className={cn(
                      'ml-auto rounded-full border px-1.5 py-px text-[8px] capitalize',
                      PRIORITY[s.priority]
                    )}
                  >
                    {s.priority}
                  </span>
                </div>
                <p className="mt-1 text-[10px] leading-relaxed text-ink-muted">
                  {s.reason}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.span
                      className="block h-full rounded-full bg-catalyst-gradient"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.confidence * 100}%` }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
                    />
                  </span>
                  <span className="font-mono text-[8px] text-ink-faint">
                    {Math.round(s.confidence * 100)}% confidence
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </AppChrome>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Globe, ScanLine, ShieldCheck } from 'lucide-react'
import { AppChrome } from './AppChrome'
import { BRAND_DNA, BRAND_PALETTE, BRAND_PERSONALITY } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'

export function BrandDnaMockup() {
  return (
    <AppChrome
      active="settings"
      title="Brand Intelligence — Northwind Labs"
      subtitle="Default brand page · synthesised from 14 scanned pages"
      actions={
        <span className="flex items-center gap-1.5 rounded-lg border border-catalyst-emerald/25 bg-catalyst-emerald/10 px-2.5 py-1.5 text-[10px] text-catalyst-emerald">
          <ShieldCheck size={11} />
          Brand health 92
        </span>
      }
    >
      {/* Single column: this mockup sits in a narrow grid cell, so viewport
          breakpoints would split it far too tight to read. */}
      <div className="space-y-4">
        <div className="space-y-3">
          {/* Scan bar */}
          <div className="app-panel relative overflow-hidden">
            <div className="flex items-center gap-2.5">
              <Globe size={13} className="text-catalyst-secondary" />
              <span className="font-mono text-[11px] text-ink">northwindlabs.com</span>
              <span className="ml-auto flex items-center gap-1.5 text-[10px] text-catalyst-emerald">
                <ScanLine size={11} />
                14 pages read
              </span>
            </div>
            <motion.span
              aria-hidden
              className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-catalyst-secondary/20 to-transparent"
              initial={{ x: '-100%' }}
              whileInView={{ x: '520%' }}
              viewport={VIEWPORT}
              transition={{ duration: 2.4, ease: EASE, repeat: Infinity, repeatDelay: 2.4 }}
            />
          </div>

          {/* DNA fields */}
          <ul className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] sm:grid-cols-2">
            {BRAND_DNA.map((f, i) => (
              <motion.li
                key={f.id}
                className="bg-white/[0.022] p-3"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                    {f.label}
                  </span>
                  <span className="font-mono text-[9px] text-catalyst-secondary">
                    {Math.round(f.confidence * 100)}%
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white">{f.value}</p>
                <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    className="h-full rounded-full bg-catalyst-gradient"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${f.confidence * 100}%` }}
                    viewport={VIEWPORT}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.9, ease: EASE }}
                  />
                </div>
                <p className="mt-1.5 text-[9px] text-ink-faint">{f.evidence}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Extracted palette
            </p>
            <div className="mt-2.5 flex gap-1.5">
              {BRAND_PALETTE.map((c, i) => (
                <motion.span
                  key={c}
                  className="h-9 flex-1 rounded-md ring-1 ring-inset ring-white/10"
                  style={{ backgroundColor: c }}
                  initial={{ opacity: 0, scaleY: 0.4 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={VIEWPORT}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[8px] text-ink-faint">
              <span>primary</span>
              <span>accent</span>
              <span>surface</span>
            </div>
          </div>

          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Brand personality
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {BRAND_PERSONALITY.map((p, i) => (
                <motion.span
                  key={p}
                  className="rounded-full border border-white/[0.09] bg-white/[0.04] px-2 py-0.5 text-[10px] text-ink"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: EASE }}
                >
                  {p}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="app-panel">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
              Governance
            </p>
            <ul className="mt-2 space-y-1.5 text-[11px] text-ink-muted">
              <li className="flex items-center justify-between gap-2">
                <span>Claim language</span>
                <span className="text-catalyst-emerald">Restricted</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Competitor mentions</span>
                <span className="text-catalyst-amber">Review required</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Tone drift tolerance</span>
                <span className="text-ink">±8%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AppChrome>
  )
}

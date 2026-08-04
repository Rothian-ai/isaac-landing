'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { AppChrome } from './AppChrome'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { CAMPAIGNS, COLLABORATIVE_STAGES } from '@/lib/data/product'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const STATUS_STYLE: Record<string, string> = {
  active: 'border-catalyst-emerald/30 bg-catalyst-emerald/10 text-catalyst-emerald',
  waiting: 'border-catalyst-accent/30 bg-catalyst-accent/10 text-catalyst-accent',
  needs_changes: 'border-catalyst-amber/30 bg-catalyst-amber/10 text-catalyst-amber',
  attention_required: 'border-catalyst-rose/30 bg-catalyst-rose/10 text-catalyst-rose',
}

const STATUS_LABEL: Record<string, string> = {
  active: 'Active',
  waiting: 'Waiting',
  needs_changes: 'Needs changes',
  attention_required: 'Attention',
}

export function WorkflowBoardMockup() {
  return (
    <AppChrome
      active="automation"
      title="Automation board — collaborative workflow"
      subtitle="Seven stages · role gates enforced at every transition"
    >
      <div className="no-scrollbar -mx-1 overflow-x-auto px-1 pb-1">
        <div className="flex min-w-[860px] gap-2.5 xl:min-w-0">
          {COLLABORATIVE_STAGES.map((stage, si) => {
            const cards = CAMPAIGNS.filter((c) => c.stage === stage.id)
            return (
              <motion.div
                key={stage.id}
                className="flex w-[152px] shrink-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 xl:w-auto xl:flex-1 xl:basis-0"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: si * 0.06, duration: 0.5, ease: EASE }}
              >
                <div className="flex items-center justify-between gap-1.5 px-0.5">
                  <span className="truncate text-[10px] font-medium text-white">
                    {stage.label}
                  </span>
                  <span className="font-mono text-[9px] text-ink-faint">
                    {cards.length}
                  </span>
                </div>
                <p className="mt-0.5 px-0.5 text-[8.5px] leading-tight text-ink-faint">
                  {stage.hint}
                </p>

                <div className="mt-2 min-h-[178px] space-y-2">
                  {cards.map((c) => (
                    <motion.article
                      key={c.id}
                      className="rounded-lg border border-white/[0.08] bg-void-100/70 p-2 backdrop-blur-sm"
                      initial={{ opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.2 + si * 0.06, duration: 0.5, ease: EASE }}
                      whileHover={{ y: -3, transition: { duration: 0.25 } }}
                    >
                      <span
                        className="block h-0.5 w-8 rounded-full"
                        style={{ backgroundColor: c.accent }}
                      />
                      <p className="mt-1.5 text-[10px] font-medium leading-snug text-white">
                        {c.name}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1">
                        {c.channels.map((id) => (
                          <PlatformGlyph key={id} id={id} size={10} />
                        ))}
                        <span className="ml-auto font-mono text-[8px] text-ink-faint">
                          {c.approved}/{c.posts}
                        </span>
                      </div>
                      <div className="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: c.accent }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${c.progress}%` }}
                          viewport={VIEWPORT}
                          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <Image
                          src={c.avatar}
                          alt=""
                          width={14}
                          height={14}
                          loading="lazy"
                          className="rounded-full"
                        />
                        <span
                          className={cn(
                            'rounded-full border px-1.5 py-px text-[8px]',
                            STATUS_STYLE[c.status]
                          )}
                        >
                          {STATUS_LABEL[c.status]}
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AppChrome>
  )
}

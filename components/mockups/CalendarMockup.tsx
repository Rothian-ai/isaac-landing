'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Filter, GripVertical } from 'lucide-react'
import { useState } from 'react'
import { AppChrome } from './AppChrome'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'
import { EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface Slot {
  id: string
  day: number
  time: string
  title: string
  platforms: string[]
  status: 'draft' | 'approved' | 'scheduled' | 'published'
}

const INITIAL: Slot[] = [
  {
    id: 's1',
    day: 0,
    time: '09:15',
    title: 'The gap nobody fixed',
    platforms: ['instagram', 'facebook'],
    status: 'published',
  },
  {
    id: 's2',
    day: 1,
    time: '12:30',
    title: 'How we built it',
    platforms: ['linkedin'],
    status: 'published',
  },
  {
    id: 's3',
    day: 2,
    time: '17:45',
    title: 'What testers said',
    platforms: ['instagram', 'tiktok'],
    status: 'scheduled',
  },
  {
    id: 's4',
    day: 3,
    time: '11:00',
    title: 'Ask us anything',
    platforms: ['threads'],
    status: 'approved',
  },
  {
    id: 's5',
    day: 4,
    time: '09:15',
    title: 'It is live',
    platforms: ['instagram', 'facebook', 'pinterest'],
    status: 'approved',
  },
  {
    id: 's6',
    day: 4,
    time: '18:20',
    title: 'Week one, in numbers',
    platforms: ['linkedin', 'twitter'],
    status: 'draft',
  },
  {
    id: 's7',
    day: 6,
    time: '10:30',
    title: 'Refill reminder',
    platforms: ['instagram'],
    status: 'draft',
  },
]

const STATUS: Record<Slot['status'], { ring: string; dot: string; label: string }> = {
  draft: { ring: 'border-white/12', dot: 'bg-ink-faint', label: 'Draft' },
  approved: {
    ring: 'border-catalyst-secondary/35',
    dot: 'bg-catalyst-secondary',
    label: 'Approved',
  },
  scheduled: {
    ring: 'border-catalyst-accent/35',
    dot: 'bg-catalyst-accent',
    label: 'Scheduled',
  },
  published: {
    ring: 'border-catalyst-emerald/35',
    dot: 'bg-catalyst-emerald',
    label: 'Published',
  },
}

export function CalendarMockup() {
  const [slots, setSlots] = useState(INITIAL)
  const [dragging, setDragging] = useState<string | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  const move = (id: string, day: number) => {
    setSlots((prev) => prev.map((s) => (s.id === id ? { ...s, day } : s)))
  }

  return (
    <AppChrome
      active="calendar"
      title="Editorial calendar"
      subtitle="Drag any post to reschedule — the queue re-resolves in the workspace timezone"
      actions={
        <span className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-ink-faint">
          <Filter size={11} />3 filters
        </span>
      }
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.07] text-ink-faint">
            <ChevronLeft size={12} />
          </span>
          <span className="font-display text-xs font-medium text-white">February 2026</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.07] text-ink-faint">
            <ChevronRight size={12} />
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {(Object.keys(STATUS) as Slot['status'][]).map((k) => (
            <span key={k} className="flex items-center gap-1.5 text-[9px] text-ink-faint">
              <span className={cn('h-1.5 w-1.5 rounded-full', STATUS[k].dot)} />
              {STATUS[k].label}
            </span>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-1 overflow-x-auto px-1 pb-1">
        <div className="grid min-w-[560px] grid-cols-7 gap-1.5">
          {DAYS.map((d, i) => (
            <div key={d} className="pb-1 text-center">
              <span className="font-mono text-[9px] uppercase tracking-widest text-ink-faint">
                {d}
              </span>
              <span className="mt-0.5 block text-[10px] text-ink-muted">{2 + i}</span>
            </div>
          ))}

          {DAYS.map((d, dayIndex) => (
            <motion.div
              key={`col-${d}`}
              className={cn(
                'min-h-[168px] rounded-lg border p-1.5 transition-colors duration-300',
                hovered === dayIndex && dragging
                  ? 'border-catalyst-secondary/50 bg-catalyst-primary/10'
                  : 'border-white/[0.06] bg-white/[0.015]'
              )}
              onPointerEnter={() => setHovered(dayIndex)}
              onPointerLeave={() => setHovered((h) => (h === dayIndex ? null : h))}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{
                delay: dayIndex * 0.04,
                duration: 0.45,
                ease: EASE,
              }}
            >
              <div className="space-y-1.5">
                {slots
                  .filter((s) => s.day === dayIndex)
                  .map((s) => (
                    <motion.article
                      key={s.id}
                      layout
                      layoutId={s.id}
                      drag
                      dragSnapToOrigin
                      dragElastic={0.16}
                      dragMomentum={false}
                      onDragStart={() => setDragging(s.id)}
                      onDragEnd={() => {
                        if (hovered !== null) move(s.id, hovered)
                        setDragging(null)
                      }}
                      whileDrag={{
                        scale: 1.06,
                        zIndex: 30,
                        cursor: 'grabbing',
                        boxShadow: '0 22px 50px -18px rgba(99,102,241,0.8)',
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className={cn(
                        'group relative cursor-grab rounded-md border bg-void-100/85 p-1.5 backdrop-blur-sm',
                        STATUS[s.status].ring
                      )}
                    >
                      <div className="flex items-center gap-1">
                        <GripVertical
                          size={9}
                          className="shrink-0 text-ink-faint opacity-0 transition-opacity group-hover:opacity-100"
                        />
                        <span className="font-mono text-[8px] text-ink-faint">
                          {s.time}
                        </span>
                        <span
                          className={cn(
                            'ml-auto h-1 w-1 shrink-0 rounded-full',
                            STATUS[s.status].dot
                          )}
                        />
                      </div>
                      <p className="mt-1 text-[9.5px] font-medium leading-tight text-white">
                        {s.title}
                      </p>
                      <div className="mt-1 flex items-center gap-0.5">
                        {s.platforms.map((p) => (
                          <PlatformGlyph key={p} id={p} size={9} />
                        ))}
                      </div>
                    </motion.article>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppChrome>
  )
}

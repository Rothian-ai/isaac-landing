'use client'

import {
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  LayoutDashboard,
  Megaphone,
  Package,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Navigation mirrors the real workspace sidebar. */
const NAV: { id: string; label: string; icon: LucideIcon; badge?: number }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'automation', label: 'Automation', icon: Megaphone },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'posts', label: 'Posts', icon: Package },
  { id: 'approvals', label: 'Approvals', icon: CheckCircle2, badge: 3 },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'organizations', label: 'Organisation', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
]

interface AppChromeProps {
  active: string
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
  /** Hide the sidebar for narrow, focused mockups. */
  compact?: boolean
}

/**
 * The workspace shell every product mockup sits inside — sidebar, workspace
 * switcher, notification bell, page header. Keeps mockups consistent and
 * recognisably the real application.
 */
export function AppChrome({
  active,
  title,
  subtitle,
  actions,
  children,
  className,
  compact = false,
}: AppChromeProps) {
  return (
    <div className={cn('app-surface flex min-h-[420px] text-left', className)}>
      {!compact && (
        <aside className="hidden w-[188px] shrink-0 flex-col border-r border-white/[0.06] bg-black/20 p-3 md:flex">
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-catalyst-gradient text-[10px] font-semibold text-white">
              NW
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-medium text-white">
                Northwind Labs
              </span>
              <span className="block text-[9px] text-ink-faint">Organisation</span>
            </span>
            <ChevronDown size={11} className="shrink-0 text-ink-faint" />
          </div>

          <nav className="mt-3 space-y-0.5">
            {NAV.map((item) => {
              const Icon = item.icon
              const isActive = item.id === active
              return (
                <span
                  key={item.id}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] transition-colors',
                    isActive
                      ? 'bg-catalyst-primary/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                      : 'text-ink-muted'
                  )}
                >
                  <Icon
                    size={13}
                    className={isActive ? 'text-catalyst-secondary' : undefined}
                  />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full border border-indigo-200/30 px-1 text-[9px] font-semibold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </span>
              )
            })}
          </nav>

          <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/[0.06] p-2">
            <Image
              src="/images/avatars/mr.svg"
              alt=""
              width={22}
              height={22}
              loading="lazy"
              className="rounded-full"
            />
            <span className="min-w-0">
              <span className="block truncate text-[10px] text-white">Mara Reyes</span>
              <span className="block text-[9px] text-ink-faint">Owner</span>
            </span>
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-sm font-medium text-white">
              {title}
            </h3>
            {subtitle ? (
              <p className="mt-0.5 truncate text-[11px] text-ink-faint">{subtitle}</p>
            ) : null}
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-ink-faint">
              <Search size={11} />
              Search
            </span>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-ink-muted">
              <Bell size={12} />
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-catalyst-rose" />
            </span>
            {actions}
          </div>
        </header>

        <div className="min-w-0 flex-1 p-4 sm:p-5">{children}</div>
      </div>
    </div>
  )
}

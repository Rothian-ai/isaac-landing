import { cn } from '@/lib/utils'

interface AuroraProps {
  className?: string
  intensity?: 'soft' | 'medium' | 'strong'
}

const OPACITY = { soft: 0.35, medium: 0.55, strong: 0.8 } as const

/** Layered radial washes — the ambient light every section sits inside. */
export function Aurora({ className, intensity = 'medium' }: AuroraProps) {
  const o = OPACITY[intensity]
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div
        className="absolute -left-[18%] -top-[28%] h-[62vw] w-[62vw] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.42) 0%, rgba(99,102,241,0) 68%)',
          opacity: o,
        }}
      />
      <div
        className="absolute -right-[14%] top-[6%] h-[52vw] w-[52vw] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(96,165,250,0.34) 0%, rgba(96,165,250,0) 70%)',
          opacity: o,
        }}
      />
      <div
        className="absolute bottom-[-24%] left-[24%] h-[46vw] w-[46vw] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(168,85,247,0) 72%)',
          opacity: o,
        }}
      />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}

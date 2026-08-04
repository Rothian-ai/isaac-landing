import { cn } from '@/lib/utils'

/** Mathematical ground plane — quiet structure behind the content. */
export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('grid-backdrop pointer-events-none absolute inset-0', className)}
    />
  )
}

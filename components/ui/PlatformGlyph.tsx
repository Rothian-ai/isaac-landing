import { PLATFORM_BY_ID } from '@/lib/data/platforms'
import { cn } from '@/lib/utils'

interface PlatformGlyphProps {
  id: string
  size?: number
  className?: string
  /** Use the platform's own hue; otherwise inherit currentColor. */
  tinted?: boolean
}

/**
 * Platform marks are loaded from /public/icons/platforms as CSS masks, so a
 * single asset can be recoloured per context without inlining any SVG.
 */
export function PlatformGlyph({
  id,
  size = 16,
  className,
  tinted = true,
}: PlatformGlyphProps) {
  const p = PLATFORM_BY_ID[id]
  if (!p) return null

  return (
    <span
      role="img"
      aria-label={p.label}
      className={cn('inline-block shrink-0', className)}
      style={{
        width: size,
        height: size,
        backgroundColor: tinted ? p.color : 'currentColor',
        WebkitMaskImage: `url(${p.icon})`,
        maskImage: `url(${p.icon})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}

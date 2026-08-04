/**
 * Single source of truth for Isaac's likeness.
 *
 * Today he is a still cutout. When the animated version lands, change `kind`
 * to 'video' and point `src` at the loop (plus `poster` at this PNG) — every
 * placement on the site picks it up without further edits, because they all
 * render through <IsaacAvatar> / <IsaacPortrait>.
 */
export interface IsaacMedia {
  kind: 'image' | 'video'
  src: string
  /** Still shown while a video buffers, and to users who opt out of motion. */
  poster: string
  /** Intrinsic aspect of the source, used to reserve layout space. */
  width: number
  height: number
  /**
   * Where his eyes sit vertically in the frame, as a percentage.
   * Drives object-position so tight crops never cut his face.
   */
  focalY: string
}

export const ISAAC_MEDIA: IsaacMedia = {
  kind: 'image',
  src: '/images/isaac/isaac-portrait.png',
  poster: '/images/isaac/isaac-portrait.png',
  width: 1024,
  height: 1024,
  focalY: '32%',
}

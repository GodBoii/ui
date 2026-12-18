import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/swatch-book/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 18, rx: 2 }],
  ['path', { d: 'M10 8l4-4 4 4-8 8' }],
  ['path', { d: 'M14 14h5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-9' }],
  ['path', { d: 'M6.5 17h.01' }],
]

/**
 * A book of swatches.
 */
export const SwatchBook = createAnimatedIcon({ name: 'SwatchBook', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/perfume-bottle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 9, width: 14, height: 12, rx: 3 }],
  ['path', { d: 'M10 9V6h4v3' }],
  ['path', { d: 'M9 3h6v3H9z' }],
  ['circle', { cx: 12, cy: 15, r: 2 }],
]

/**
 * A perfume bottle.
 */
export const PerfumeBottle = createAnimatedIcon({ name: 'PerfumeBottle', iconNode, ...ownMotion })

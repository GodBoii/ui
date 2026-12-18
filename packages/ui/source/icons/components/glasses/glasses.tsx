import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/glasses/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6.5, cy: 15, r: 3.5 }],
  ['circle', { cx: 17.5, cy: 15, r: 3.5 }],
  ['path', { d: 'M10 15h4' }],
  ['path', { d: 'M3 15L5 6h2' }],
  ['path', { d: 'M21 15l-2-9h-2' }],
]

/**
 * Glasses.
 */
export const Glasses = createAnimatedIcon({ name: 'Glasses', iconNode, ...ownMotion })

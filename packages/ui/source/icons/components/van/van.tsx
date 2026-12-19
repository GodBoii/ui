import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/van/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 17V7a2 2 0 0 1 2-2h11l5 5 2 1v6h-2' }],
  ['path', { d: 'M8 17h8' }],
  ['path', { d: 'M15 5v5h5' }],
  ['circle', { cx: 6, cy: 17, r: 2 }],
  ['circle', { cx: 18, cy: 17, r: 2 }],
]

/**
 * A van.
 */
export const Van = createAnimatedIcon({ name: 'Van', iconNode, ...ownMotion })

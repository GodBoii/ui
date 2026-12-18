import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/recycle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 19H4l3-6' }],
  ['path', { d: 'M17 19h3l-3-6' }],
  ['path', { d: 'M10 5l2-3 2 3' }],
  ['path', { d: 'M7 13l2-3M15 13l-2-3' }],
  ['path', { d: 'M10 19h4' }],
]

/**
 * Recycling.
 */
export const Recycle = createAnimatedIcon({ name: 'Recycle', iconNode, ...ownMotion })

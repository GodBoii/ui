import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mars/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 14, r: 6 }],
  ['path', { d: 'M14.2 9.8 20 4' }],
  ['path', { d: 'M15 4h5v5' }],
]

/**
 * The male symbol.
 */
export const Mars = createAnimatedIcon({ name: 'Mars', iconNode, ...ownMotion })

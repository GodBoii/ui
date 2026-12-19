import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/candy-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M15 9l2-4 3 3 1 2-4 2' }],
  ['path', { d: 'M9 15l-2 4-3-3-1-2 4-2' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No candy.
 */
export const CandyOff = createAnimatedIcon({ name: 'CandyOff', iconNode, ...ownMotion })

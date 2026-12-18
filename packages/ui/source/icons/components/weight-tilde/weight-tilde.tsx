import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/weight-tilde/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 5, r: 2 }],
  ['path', { d: 'M7 8h10l3 13H4z' }],
  ['path', { d: 'M9 15c1-1 2-1 3 0s2 1 3 0' }],
]

/**
 * About this heavy.
 */
export const WeightTilde = createAnimatedIcon({ name: 'WeightTilde', iconNode, ...ownMotion })

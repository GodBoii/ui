import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rocking-chair/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3l2 11h10' }],
  ['path', { d: 'M7 14l-2 5M17 14l2 5' }],
  ['path', { d: 'M3 19c4 2 14 2 18 0' }],
  ['path', { d: 'M17 14l1-5' }],
]

/**
 * A rocking chair.
 */
export const RockingChair = createAnimatedIcon({ name: 'RockingChair', iconNode, ...ownMotion })

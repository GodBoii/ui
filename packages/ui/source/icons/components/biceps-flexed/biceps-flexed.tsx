import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/biceps-flexed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 20h12a4 4 0 0 0 4-4c0-5-4-8-8-8-2 0-4 1-5 3l-1-5 3-3H8L5 7z' }],
  ['path', { d: 'M11 14c1-1 3-1 4 0' }],
]

/**
 * A flexed arm.
 */
export const BicepsFlexed = createAnimatedIcon({ name: 'BicepsFlexed', iconNode, ...ownMotion })

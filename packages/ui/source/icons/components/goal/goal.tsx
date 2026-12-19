import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/goal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 13V3l7 3-7 3' }],
  ['path', { d: 'M7 11a9 6 0 1 0 10 0' }],
]

/**
 * A goal.
 */
export const Goal = createAnimatedIcon({ name: 'Goal', iconNode, ...ownMotion })

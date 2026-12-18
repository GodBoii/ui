import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 14V3' }],
  ['path', { d: 'M8 7l4-4 4 4' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3' }],
]

/**
 * Leaves the box, going up.
 */
export const SquareArrowUpExit = createAnimatedIcon({
  name: 'SquareArrowUpExit',
  iconNode,
  ...ownMotion,
})

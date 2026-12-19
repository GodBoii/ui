import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-right-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 13L21 3' }],
  ['path', { d: 'M16 3h5v5' }],
  ['path', { d: 'M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6' }],
]

/**
 * Leaves the box, going up and right.
 */
export const SquareArrowUpRightExit = createAnimatedIcon({
  name: 'SquareArrowUpRightExit',
  iconNode,
  ...ownMotion,
})

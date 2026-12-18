import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-left-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 13L3 3' }],
  ['path', { d: 'M3 8L3 3L8 3' }],
  ['path', { d: 'M13 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 13' }],
]

/**
 * Leaves the box, going up and left.
 */
export const SquareArrowUpLeftExit = createAnimatedIcon({
  name: 'SquareArrowUpLeftExit',
  iconNode,
  ...ownMotion,
})

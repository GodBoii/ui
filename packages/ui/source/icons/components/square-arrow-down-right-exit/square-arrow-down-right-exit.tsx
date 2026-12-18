import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-right-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 11L21 21' }],
  ['path', { d: 'M21 16L21 21L16 21' }],
  ['path', { d: 'M11 21L5 21A2 2 0 0 1 3 19L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 11' }],
]

/**
 * Leaves the box, going down and right.
 */
export const SquareArrowDownRightExit = createAnimatedIcon({
  name: 'SquareArrowDownRightExit',
  iconNode,
  ...ownMotion,
})

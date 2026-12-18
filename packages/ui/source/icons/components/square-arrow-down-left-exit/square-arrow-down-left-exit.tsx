import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-left-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 11L3 21' }],
  ['path', { d: 'M8 21L3 21L3 16' }],
  ['path', { d: 'M3 11L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L13 21' }],
]

/**
 * Leaves the box, going down and left.
 */
export const SquareArrowDownLeftExit = createAnimatedIcon({
  name: 'SquareArrowDownLeftExit',
  iconNode,
  ...ownMotion,
})

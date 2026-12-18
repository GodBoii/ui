import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-left-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 21L11 11' }],
  ['path', { d: 'M11 16L11 11L16 11' }],
  ['path', { d: 'M11 21L5 21A2 2 0 0 1 3 19L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 11' }],
]

/**
 * Comes into the box, going up and left.
 */
export const SquareArrowUpLeftEnter = createAnimatedIcon({
  name: 'SquareArrowUpLeftEnter',
  iconNode,
  ...ownMotion,
})

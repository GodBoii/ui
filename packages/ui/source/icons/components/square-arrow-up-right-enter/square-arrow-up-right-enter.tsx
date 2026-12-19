import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-right-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21L13 11' }],
  ['path', { d: 'M8 11h5v5' }],
  ['path', { d: 'M3 11V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6' }],
]

/**
 * Comes into the box, going up and right.
 */
export const SquareArrowUpRightEnter = createAnimatedIcon({
  name: 'SquareArrowUpRightEnter',
  iconNode,
  ...ownMotion,
})

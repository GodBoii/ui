import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-right-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3L13 13' }],
  ['path', { d: 'M13 8L13 13L8 13' }],
  ['path', { d: 'M13 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 13' }],
]

/**
 * Comes into the box, going down and right.
 */
export const SquareArrowDownRightEnter = createAnimatedIcon({
  name: 'SquareArrowDownRightEnter',
  iconNode,
  ...ownMotion,
})

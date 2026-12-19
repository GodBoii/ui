import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-left-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 3L11 13' }],
  ['path', { d: 'M16 13L11 13L11 8' }],
  ['path', { d: 'M21 13L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 5A2 2 0 0 1 5 3L11 3' }],
]

/**
 * Comes into the box, going down and left.
 */
export const SquareArrowDownLeftEnter = createAnimatedIcon({
  name: 'SquareArrowDownLeftEnter',
  iconNode,
  ...ownMotion,
})

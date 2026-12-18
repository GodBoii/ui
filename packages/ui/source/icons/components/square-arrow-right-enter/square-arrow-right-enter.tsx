import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-right-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12L14 12' }],
  ['path', { d: 'M10 8L14 12L10 16' }],
  [
    'path',
    {
      d: 'M3 16L3 19A2 2 0 0 0 5 21L19 21A2 2 0 0 0 21 19L21 5A2 2 0 0 0 19 3L5 3A2 2 0 0 0 3 5L3 8',
    },
  ],
]

/**
 * Comes into the box, going right.
 */
export const SquareArrowRightEnter = createAnimatedIcon({
  name: 'SquareArrowRightEnter',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-right-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 12L21 12' }],
  ['path', { d: 'M17 8L21 12L17 16' }],
  [
    'path',
    {
      d: 'M21 16L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 8',
    },
  ],
]

/**
 * Leaves the box, going right.
 */
export const SquareArrowRightExit = createAnimatedIcon({
  name: 'SquareArrowRightExit',
  iconNode,
  ...ownMotion,
})

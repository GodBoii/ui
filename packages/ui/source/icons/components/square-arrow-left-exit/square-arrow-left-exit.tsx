import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-left-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 12L3 12' }],
  ['path', { d: 'M7 16L3 12L7 8' }],
  [
    'path',
    {
      d: 'M3 8L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 16',
    },
  ],
]

/**
 * Leaves the box, going left.
 */
export const SquareArrowLeftExit = createAnimatedIcon({
  name: 'SquareArrowLeftExit',
  iconNode,
  ...ownMotion,
})

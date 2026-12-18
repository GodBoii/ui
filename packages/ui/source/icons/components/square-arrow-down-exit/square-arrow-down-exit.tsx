import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 10L12 21' }],
  ['path', { d: 'M16 17L12 21L8 17' }],
  [
    'path',
    {
      d: 'M8 21L5 21A2 2 0 0 1 3 19L3 5A2 2 0 0 1 5 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L16 21',
    },
  ],
]

/**
 * Leaves the box, going down.
 */
export const SquareArrowDownExit = createAnimatedIcon({
  name: 'SquareArrowDownExit',
  iconNode,
  ...ownMotion,
})

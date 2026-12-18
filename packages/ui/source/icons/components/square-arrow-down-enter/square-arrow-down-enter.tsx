import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L12 14' }],
  ['path', { d: 'M16 10L12 14L8 10' }],
  [
    'path',
    {
      d: 'M8 3L5 3A2 2 0 0 0 3 5L3 19A2 2 0 0 0 5 21L19 21A2 2 0 0 0 21 19L21 5A2 2 0 0 0 19 3L16 3',
    },
  ],
]

/**
 * Comes into the box, going down.
 */
export const SquareArrowDownEnter = createAnimatedIcon({
  name: 'SquareArrowDownEnter',
  iconNode,
  ...ownMotion,
})

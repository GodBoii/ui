import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-left-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L10 12' }],
  ['path', { d: 'M14 16L10 12L14 8' }],
  [
    'path',
    {
      d: 'M21 8L21 5A2 2 0 0 0 19 3L5 3A2 2 0 0 0 3 5L3 19A2 2 0 0 0 5 21L19 21A2 2 0 0 0 21 19L21 16',
    },
  ],
]

/**
 * Comes into the box, going left.
 */
export const SquareArrowLeftEnter = createAnimatedIcon({
  name: 'SquareArrowLeftEnter',
  iconNode,
  ...ownMotion,
})

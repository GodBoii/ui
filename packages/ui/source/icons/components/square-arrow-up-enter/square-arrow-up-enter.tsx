import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21V10' }],
  ['path', { d: 'M8 14l4-4 4 4' }],
  ['path', { d: 'M16 21h3a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3' }],
]

/**
 * Comes into the box, going up.
 */
export const SquareArrowUpEnter = createAnimatedIcon({
  name: 'SquareArrowUpEnter',
  iconNode,
  ...ownMotion,
})

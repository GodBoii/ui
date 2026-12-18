import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-round-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 11v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8' }],
  ['path', { d: 'M13 3a8 8 0 0 1 8 8' }],
]

/**
 * A box with a rounded corner.
 */
export const SquareRoundCorner = createAnimatedIcon({
  name: 'SquareRoundCorner',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-plus-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7' }],
  ['path', { d: 'M18 15v6' }],
  ['path', { d: 'M15 18h6' }],
]

/**
 * Adds to a box.
 */
export const SquarePlusCorner = createAnimatedIcon({
  name: 'SquarePlusCorner',
  iconNode,
  ...ownMotion,
})

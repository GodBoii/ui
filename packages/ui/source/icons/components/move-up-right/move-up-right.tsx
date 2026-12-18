import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 19L19 5' }],
  ['path', { d: 'M13 5h6v6' }],
]

/**
 * Moves up and right.
 */
export const MoveUpRight = createAnimatedIcon({ name: 'MoveUpRight', iconNode, ...ownMotion })

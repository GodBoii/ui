import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-down-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5L19 19' }],
  ['path', { d: 'M19 13L19 19L13 19' }],
]

/**
 * Moves down and right.
 */
export const MoveDownRight = createAnimatedIcon({ name: 'MoveDownRight', iconNode, ...ownMotion })

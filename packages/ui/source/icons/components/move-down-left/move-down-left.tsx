import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 5L5 19' }],
  ['path', { d: 'M11 19L5 19L5 13' }],
]

/**
 * Moves down and left.
 */
export const MoveDownLeft = createAnimatedIcon({ name: 'MoveDownLeft', iconNode, ...ownMotion })

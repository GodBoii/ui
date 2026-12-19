import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 19L5 5' }],
  ['path', { d: 'M5 11L5 5L11 5' }],
]

/**
 * Moves up and left.
 */
export const MoveUpLeft = createAnimatedIcon({ name: 'MoveUpLeft', iconNode, ...ownMotion })

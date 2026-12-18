import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L12 21' }],
  ['path', { d: 'M16 17L12 21L8 17' }],
]

/**
 * Moves down.
 */
export const MoveDown = createAnimatedIcon({ name: 'MoveDown', iconNode, ...ownMotion })

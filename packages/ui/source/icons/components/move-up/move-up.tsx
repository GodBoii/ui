import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21V3' }],
  ['path', { d: 'M8 7l4-4 4 4' }],
]

/**
 * Moves up.
 */
export const MoveUp = createAnimatedIcon({ name: 'MoveUp', iconNode, ...ownMotion })

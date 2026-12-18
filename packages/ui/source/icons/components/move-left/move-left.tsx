import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L3 12' }],
  ['path', { d: 'M7 16L3 12L7 8' }],
]

/**
 * Moves left.
 */
export const MoveLeft = createAnimatedIcon({ name: 'MoveLeft', iconNode, ...ownMotion })

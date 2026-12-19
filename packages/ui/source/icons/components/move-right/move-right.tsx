import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12L21 12' }],
  ['path', { d: 'M17 8L21 12L17 16' }],
]

/**
 * Moves right.
 */
export const MoveRight = createAnimatedIcon({ name: 'MoveRight', iconNode, ...ownMotion })

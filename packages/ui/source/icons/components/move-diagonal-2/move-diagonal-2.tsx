import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-diagonal-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 12L19 19' }],
  ['path', { d: 'M19 13L19 19L13 19' }],
  ['path', { d: 'M12 12L5 5' }],
  ['path', { d: 'M11 5L5 5L5 11' }],
]

/**
 * Moves along the other diagonal.
 */
export const MoveDiagonal2 = createAnimatedIcon({ name: 'MoveDiagonal2', iconNode, ...ownMotion })

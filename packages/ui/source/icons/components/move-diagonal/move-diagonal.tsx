import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-diagonal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 12L5 19' }],
  ['path', { d: 'M5 13v6h6' }],
  ['path', { d: 'M12 12l7-7' }],
  ['path', { d: 'M13 5h6v6' }],
]

/**
 * Moves along a diagonal.
 */
export const MoveDiagonal = createAnimatedIcon({ name: 'MoveDiagonal', iconNode, ...ownMotion })

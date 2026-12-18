import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hands-folded/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 22l-4-4V9a2 2 0 0 1 4 0v4' }],
  ['path', { d: 'M14 22l4-4V9a2 2 0 0 0-4 0v4' }],
  ['path', { d: 'M12 3v10' }],
]

/**
 * Hands folded together.
 */
export const HandsFolded = createAnimatedIcon({ name: 'HandsFolded', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rose/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 11a4 4 0 0 1-4-4c0-2 2-4 4-4s4 2 4 4a4 4 0 0 1-4 4z' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M12 16c-2 0-4-1-5-3 2 0 4 1 5 3z' }],
  ['path', { d: 'M12 7l2-2' }],
]

/**
 * A rose.
 */
export const Rose = createAnimatedIcon({ name: 'Rose', iconNode, ...ownMotion })

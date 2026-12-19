import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squirrel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 21H9a5 5 0 0 1-5-5 4 4 0 0 1 8 0' }],
  ['path', { d: 'M12 16c0-3 2-5 2-8a5 5 0 0 1 9-2 3 3 0 0 1-3 4c0 4-2 7-2 11' }],
  ['path', { d: 'M17 7h.01' }],
]

/**
 * A squirrel.
 */
export const Squirrel = createAnimatedIcon({ name: 'Squirrel', iconNode, ...ownMotion })

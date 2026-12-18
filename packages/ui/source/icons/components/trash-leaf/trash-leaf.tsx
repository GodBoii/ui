import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trash-leaf/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7h16' }],
  ['path', { d: 'M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }],
  ['path', { d: 'M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12' }],
  ['path', { d: 'M10 16c0-3 2-5 5-5 0 3-2 5-5 5z' }],
]

/**
 * Compost.
 */
export const TrashLeaf = createAnimatedIcon({ name: 'TrashLeaf', iconNode, ...ownMotion })

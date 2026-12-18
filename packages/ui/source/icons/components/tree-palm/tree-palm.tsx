import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tree-palm/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 9c-1 4-1 8 0 12' }],
  ['path', { d: 'M12 9c-2-3-5-4-9-3 3 0 6 1 9 3z' }],
  ['path', { d: 'M12 9c2-3 5-4 9-3-3 0-6 1-9 3z' }],
  ['path', { d: 'M12 9c0-3-2-5-5-6M12 9c0-3 2-5 5-6' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * A palm tree.
 */
export const TreePalm = createAnimatedIcon({ name: 'TreePalm', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/jacket/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3L4 6v15h5V9' }],
  ['path', { d: 'M15 3l5 3v15h-5V9' }],
  ['path', { d: 'M9 3l3 4 3-4' }],
  ['path', { d: 'M12 7v14' }],
]

/**
 * A jacket.
 */
export const Jacket = createAnimatedIcon({ name: 'Jacket', iconNode, ...ownMotion })

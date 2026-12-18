import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/leather/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3c2 1 4 1 6 0s4-1 6 0l2 4-2 4 2 6-2 4c-2-1-4-1-6 0s-4 1-6 0l-2-4 2-6-2-4z' }],
]

/**
 * A piece of leather.
 */
export const Leather = createAnimatedIcon({ name: 'Leather', iconNode, ...ownMotion })

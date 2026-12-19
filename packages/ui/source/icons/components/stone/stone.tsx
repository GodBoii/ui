import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17c0-5 3-11 9-11 5 0 9 4 9 9 0 3-2 5-5 5H6a3 3 0 0 1-3-3z' }],
  ['path', { d: 'M9 11l3 2' }],
]

/**
 * A stone.
 */
export const Stone = createAnimatedIcon({ name: 'Stone', iconNode, ...ownMotion })

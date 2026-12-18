import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tent-tree/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 21l6-10 6 10z' }],
  ['path', { d: 'M8 21v-4' }],
  ['path', { d: 'M17 3l4 6h-3l3 5h-8l3-5h-3z' }],
  ['path', { d: 'M17 14v7' }],
]

/**
 * A tent by a tree.
 */
export const TentTree = createAnimatedIcon({ name: 'TentTree', iconNode, ...ownMotion })

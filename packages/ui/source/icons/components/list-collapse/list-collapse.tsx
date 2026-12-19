import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-collapse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5l2.5 2.5L3 10' }],
  ['path', { d: 'M3 14l2.5 2.5L3 19' }],
  ['path', { d: 'M10 6h11' }],
  ['path', { d: 'M10 12h11' }],
  ['path', { d: 'M10 18h11' }],
]

/**
 * Collapses items of a list.
 */
export const ListCollapse = createAnimatedIcon({ name: 'ListCollapse', iconNode, ...ownMotion })

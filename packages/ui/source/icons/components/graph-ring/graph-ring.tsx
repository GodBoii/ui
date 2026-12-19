import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/graph-ring/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 4, r: 2 }],
  ['circle', { cx: 19, cy: 16, r: 2 }],
  ['circle', { cx: 5, cy: 16, r: 2 }],
  ['path', { d: 'M13.5 5.5l4.5 8.7' }],
  ['path', { d: 'M17 17H7' }],
  ['path', { d: 'M6 14.2l4.5-8.7' }],
]

/**
 * A ring of points.
 */
export const GraphRing = createAnimatedIcon({ name: 'GraphRing', iconNode, ...ownMotion })

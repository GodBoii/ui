import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/graph-star/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['circle', { cx: 12, cy: 3.5, r: 1.5 }],
  ['circle', { cx: 20, cy: 9, r: 1.5 }],
  ['circle', { cx: 17, cy: 20, r: 1.5 }],
  ['circle', { cx: 7, cy: 20, r: 1.5 }],
  ['circle', { cx: 4, cy: 9, r: 1.5 }],
  ['path', { d: 'M12 5v5M18.6 9.5 14 11.3M16 18.7l-2.8-5M8 18.7l2.8-5M5.4 9.5 10 11.3' }],
]

/**
 * A star of linked points.
 */
export const GraphStar = createAnimatedIcon({ name: 'GraphStar', iconNode, ...ownMotion })

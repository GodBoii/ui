import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/graph-path/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 5, cy: 19, r: 2 }],
  ['circle', { cx: 12, cy: 7, r: 2 }],
  ['circle', { cx: 19, cy: 17, r: 2 }],
  ['path', { d: 'M6 17.3l5-8.6' }],
  ['path', { d: 'M13 8.7l5 6.6' }],
]

/**
 * A path through points.
 */
export const GraphPath = createAnimatedIcon({ name: 'GraphPath', iconNode, ...ownMotion })

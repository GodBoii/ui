import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/graph-hub/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['circle', { cx: 4, cy: 4, r: 2 }],
  ['circle', { cx: 20, cy: 4, r: 2 }],
  ['circle', { cx: 4, cy: 20, r: 2 }],
  ['circle', { cx: 20, cy: 20, r: 2 }],
  ['path', { d: 'M5.5 5.5l4.4 4.4M18.5 5.5l-4.4 4.4M5.5 18.5l4.4-4.4M18.5 18.5l-4.4-4.4' }],
]

/**
 * A hub of linked points.
 */
export const GraphHub = createAnimatedIcon({ name: 'GraphHub', iconNode, ...ownMotion })

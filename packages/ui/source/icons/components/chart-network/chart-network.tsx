import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-network/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M9.3 13.7l2.4-3.4' }],
  ['path', { d: 'M13.9 9.8l2.2 1.9' }],
  ['circle', { cx: 8.5, cy: 15, r: 1.5 }],
  ['circle', { cx: 12.5, cy: 9, r: 1.5 }],
  ['circle', { cx: 17.5, cy: 12.5, r: 1.5 }],
]

/**
 * A chart of linked points.
 */
export const ChartNetwork = createAnimatedIcon({ name: 'ChartNetwork', iconNode, ...ownMotion })

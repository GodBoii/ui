import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bar-big/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['rect', { x: 8, y: 6, width: 8, height: 4, rx: 1 }],
  ['rect', { x: 8, y: 13, width: 12, height: 4, rx: 1 }],
]

/**
 * A bar chart with wide bars.
 */
export const ChartBarBig = createAnimatedIcon({ name: 'ChartBarBig', iconNode, ...ownMotion })

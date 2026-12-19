import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bar-stacked/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M13 6v4' }],
  ['path', { d: 'M12 13v4' }],
  ['rect', { x: 8, y: 6, width: 11, height: 4, rx: 1 }],
  ['rect', { x: 8, y: 13, width: 8, height: 4, rx: 1 }],
]

/**
 * A bar chart of parts.
 */
export const ChartBarStacked = createAnimatedIcon({
  name: 'ChartBarStacked',
  iconNode,
  ...ownMotion,
})

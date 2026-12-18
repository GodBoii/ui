import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chart-gantt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 8h6' }],
  ['path', { d: 'M10 12h7' }],
  ['path', { d: 'M8 16h5' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A timeline of tasks in a square.
 */
export const SquareChartGantt = createAnimatedIcon({
  name: 'SquareChartGantt',
  iconNode,
  ...ownMotion,
})

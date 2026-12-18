import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-column-big/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['rect', { x: 8, y: 9, width: 4, height: 8, rx: 1 }],
  ['rect', { x: 15, y: 5, width: 4, height: 12, rx: 1 }],
]

/**
 * A column chart with wide columns.
 */
export const ChartColumnBig = createAnimatedIcon({ name: 'ChartColumnBig', iconNode, ...ownMotion })

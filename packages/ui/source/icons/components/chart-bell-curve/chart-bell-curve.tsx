import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bell-curve/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M7 17c2.5 0 3-9 5.5-9s3 9 5.5 9' }],
]

/**
 * A normal distribution.
 */
export const ChartBellCurve = createAnimatedIcon({ name: 'ChartBellCurve', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bar-decreasing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 7h12' }],
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M8 17h4' }],
]

/**
 * Bars that shrink.
 */
export const ChartBarDecreasing = createAnimatedIcon({
  name: 'ChartBarDecreasing',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bar-increasing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 7h4' }],
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M8 17h12' }],
]

/**
 * Bars that grow.
 */
export const ChartBarIncreasing = createAnimatedIcon({
  name: 'ChartBarIncreasing',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-no-axes-column-decreasing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 20v-14' }],
  ['path', { d: 'M12 20v-8' }],
  ['path', { d: 'M18 20v-4' }],
]

/**
 * Columns that shrink.
 */
export const ChartNoAxesColumnDecreasing = createAnimatedIcon({
  name: 'ChartNoAxesColumnDecreasing',
  iconNode,
  ...ownMotion,
})

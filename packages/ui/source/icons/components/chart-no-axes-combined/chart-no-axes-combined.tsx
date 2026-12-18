import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-no-axes-combined/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 20v-4' }],
  ['path', { d: 'M12 20v-7' }],
  ['path', { d: 'M18 20v-6' }],
  ['path', { d: 'M4 11l5-4 5 3 6-6' }],
]

/**
 * Columns with a trend line.
 */
export const ChartNoAxesCombined = createAnimatedIcon({
  name: 'ChartNoAxesCombined',
  iconNode,
  ...ownMotion,
})

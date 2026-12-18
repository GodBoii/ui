import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-chart-column-increasing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M9 18v-2' }],
  ['path', { d: 'M12 18v-4' }],
  ['path', { d: 'M15 18v-6' }],
]

/**
 * A file of a growing chart.
 */
export const FileChartColumnIncreasing = createAnimatedIcon({
  name: 'FileChartColumnIncreasing',
  iconNode,
  ...ownMotion,
})

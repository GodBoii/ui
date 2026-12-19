import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-chart-pie/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M15.5 15A3.5 3.5 0 1 1 12 11.5V15z' }],
  ['path', { d: 'M14 10.5a3.5 3.5 0 0 1 3 3h-3z' }],
]

/**
 * A file of a pie chart.
 */
export const FileChartPie = createAnimatedIcon({ name: 'FileChartPie', iconNode, ...ownMotion })

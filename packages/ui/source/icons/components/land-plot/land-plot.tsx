import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/land-plot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4l9 5-9 5-9-5z' }],
  ['path', { d: 'M3 14l9 5 9-5' }],
  ['path', { d: 'M12 4v4' }],
]

/**
 * A plot of land.
 */
export const LandPlot = createAnimatedIcon({ name: 'LandPlot', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-lines-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M3 5h18M3 12h18M3 19h18' }]]

/**
 * Horizontal grid lines.
 */
export const GridLinesHorizontal = createAnimatedIcon({
  name: 'GridLinesHorizontal',
  iconNode,
  ...ownMotion,
})

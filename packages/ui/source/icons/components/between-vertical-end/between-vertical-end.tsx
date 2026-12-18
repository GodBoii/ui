import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/between-vertical-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 13, rx: 1 }],
  ['rect', { x: 14, y: 3, width: 7, height: 13, rx: 1 }],
  ['path', { d: 'M9 22l3-3 3 3' }],
]

/**
 * Inserts at the end of a column.
 */
export const BetweenVerticalEnd = createAnimatedIcon({
  name: 'BetweenVerticalEnd',
  iconNode,
  ...ownMotion,
})

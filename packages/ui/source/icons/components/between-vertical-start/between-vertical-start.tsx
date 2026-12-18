import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/between-vertical-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 7, height: 13, rx: 1 }],
  ['rect', { x: 14, y: 8, width: 7, height: 13, rx: 1 }],
  ['path', { d: 'M9 2l3 3 3-3' }],
]

/**
 * Inserts at the start of a column.
 */
export const BetweenVerticalStart = createAnimatedIcon({
  name: 'BetweenVerticalStart',
  iconNode,
  ...ownMotion,
})

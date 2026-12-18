import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/between-horizontal-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 13, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 13, height: 7, rx: 1 }],
  ['path', { d: 'M22 15l-3-3 3-3' }],
]

/**
 * Inserts at the end of a row.
 */
export const BetweenHorizontalEnd = createAnimatedIcon({
  name: 'BetweenHorizontalEnd',
  iconNode,
  ...ownMotion,
})

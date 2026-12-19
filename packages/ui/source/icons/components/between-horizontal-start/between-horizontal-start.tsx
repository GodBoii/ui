import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/between-horizontal-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 3, width: 13, height: 7, rx: 1 }],
  ['rect', { x: 8, y: 14, width: 13, height: 7, rx: 1 }],
  ['path', { d: 'M2 9l3 3-3 3' }],
]

/**
 * Inserts at the start of a row.
 */
export const BetweenHorizontalStart = createAnimatedIcon({
  name: 'BetweenHorizontalStart',
  iconNode,
  ...ownMotion,
})

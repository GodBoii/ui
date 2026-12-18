import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flag-triangle-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 21V3' }],
  ['path', { d: 'M6 3l13 5-13 5' }],
]

/**
 * A pennant pointing right.
 */
export const FlagTriangleRight = createAnimatedIcon({
  name: 'FlagTriangleRight',
  iconNode,
  ...ownMotion,
})

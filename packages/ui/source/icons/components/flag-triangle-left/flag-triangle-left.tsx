import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flag-triangle-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 21V3' }],
  ['path', { d: 'M18 3L5 8l13 5' }],
]

/**
 * A pennant pointing left.
 */
export const FlagTriangleLeft = createAnimatedIcon({
  name: 'FlagTriangleLeft',
  iconNode,
  ...ownMotion,
})

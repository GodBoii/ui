import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-to-axis-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L3 12' }],
  ['path', { d: 'M15 5L12 9L9 5z' }],
  ['path', { d: 'M15 19L12 15L9 19z' }],
]

/**
 * Gathers toward a horizontal axis.
 */
export const CaretsToAxisVertical = createAnimatedIcon({
  name: 'CaretsToAxisVertical',
  iconNode,
  ...ownMotion,
})

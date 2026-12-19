import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-from-axis-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L3 12' }],
  ['path', { d: 'M15 9L12 5L9 9z' }],
  ['path', { d: 'M15 15L12 19L9 15z' }],
]

/**
 * Spreads from a horizontal axis.
 */
export const CaretsFromAxisVertical = createAnimatedIcon({
  name: 'CaretsFromAxisVertical',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-from-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L19 12M16 12L14 12M10 12L8 12M5 12L3 12' }],
  ['path', { d: 'M15 9L12 5L9 9z' }],
  ['path', { d: 'M15 15L12 19L9 15z' }],
]

/**
 * Spreads from a horizontal axis, dashed.
 */
export const CaretsFromAxisDashedVertical = createAnimatedIcon({
  name: 'CaretsFromAxisDashedVertical',
  iconNode,
  ...ownMotion,
})

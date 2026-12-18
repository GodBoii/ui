import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-to-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L19 12M16 12L14 12M10 12L8 12M5 12L3 12' }],
  ['path', { d: 'M15 5L12 9L9 5z' }],
  ['path', { d: 'M15 19L12 15L9 19z' }],
]

/**
 * Gathers toward a horizontal axis, dashed.
 */
export const CaretsToAxisDashedVertical = createAnimatedIcon({
  name: 'CaretsToAxisDashedVertical',
  iconNode,
  ...ownMotion,
})

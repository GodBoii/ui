import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-from-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M9 9l-4 3 4 3z' }],
  ['path', { d: 'M15 9l4 3-4 3z' }],
]

/**
 * Spreads from a vertical axis, dashed.
 */
export const CaretsFromAxisDashedHorizontal = createAnimatedIcon({
  name: 'CaretsFromAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-to-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M5 9l4 3-4 3z' }],
  ['path', { d: 'M19 9l-4 3 4 3z' }],
]

/**
 * Gathers toward a vertical axis, dashed.
 */
export const CaretsToAxisDashedHorizontal = createAnimatedIcon({
  name: 'CaretsToAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})

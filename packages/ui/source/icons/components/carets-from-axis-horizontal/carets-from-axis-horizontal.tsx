import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carets-from-axis-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M9 9l-4 3 4 3z' }],
  ['path', { d: 'M15 9l4 3-4 3z' }],
]

/**
 * Spreads from a vertical axis.
 */
export const CaretsFromAxisHorizontal = createAnimatedIcon({
  name: 'CaretsFromAxisHorizontal',
  iconNode,
  ...ownMotion,
})

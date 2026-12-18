import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3L19 3A2 2 0 0 1 21 5L21 19A2 2 0 0 1 19 21L14 21' }],
  ['path', { d: 'M10 3L5 3A2 2 0 0 0 3 5L3 19A2 2 0 0 0 5 21L10 21' }],
  ['path', { d: 'M12 3L12 5M12 8L12 10M12 14L12 16M12 19L12 21' }],
]

/**
 * A box cut by a vertical axis, dashed.
 */
export const SquareAxisDashedVertical = createAnimatedIcon({
  name: 'SquareAxisDashedVertical',
  iconNode,
  ...ownMotion,
})

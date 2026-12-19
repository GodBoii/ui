import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-dot-bottom-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L12 15' }],
  ['circle', { cx: 12, cy: 18, r: 3 }],
]

/**
 * A line that ends in a point at the bottom.
 */
export const LineDotBottomVertical = createAnimatedIcon({
  name: 'LineDotBottomVertical',
  iconNode,
  ...ownMotion,
})

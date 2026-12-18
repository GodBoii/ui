import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-dot-top-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21L12 9' }],
  ['circle', { cx: 12, cy: 6, r: 3 }],
]

/**
 * A line that ends in a point at the top.
 */
export const LineDotTopVertical = createAnimatedIcon({
  name: 'LineDotTopVertical',
  iconNode,
  ...ownMotion,
})

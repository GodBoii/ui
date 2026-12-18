import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-dot-right-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h12' }],
  ['circle', { cx: 18, cy: 12, r: 3 }],
]

/**
 * A line that ends in a point on the right.
 */
export const LineDotRightHorizontal = createAnimatedIcon({
  name: 'LineDotRightHorizontal',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-dot-left-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L9 12' }],
  ['circle', { cx: 6, cy: 12, r: 3 }],
]

/**
 * A line that ends in a point on the left.
 */
export const LineDotLeftHorizontal = createAnimatedIcon({
  name: 'LineDotLeftHorizontal',
  iconNode,
  ...ownMotion,
})

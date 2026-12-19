import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/route-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 19, r: 2 }],
  ['path', { d: 'M8 19h8.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H19' }],
  ['path', { d: 'M16 2l3 3-3 3' }],
]

/**
 * A route that heads right.
 */
export const RouteArrowRight = createAnimatedIcon({
  name: 'RouteArrowRight',
  iconNode,
  ...ownMotion,
})

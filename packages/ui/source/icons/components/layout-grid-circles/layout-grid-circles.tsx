import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-grid-circles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7.5, cy: 7.5, r: 3.5 }],
  ['circle', { cx: 16.5, cy: 7.5, r: 3.5 }],
  ['circle', { cx: 7.5, cy: 16.5, r: 3.5 }],
  ['circle', { cx: 16.5, cy: 16.5, r: 3.5 }],
]

/**
 * A grid of round items.
 */
export const LayoutGridCircles = createAnimatedIcon({
  name: 'LayoutGridCircles',
  iconNode,
  ...ownMotion,
})

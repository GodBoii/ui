import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scissors-line-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 5, cy: 7, r: 2.5 }],
  ['circle', { cx: 5, cy: 17, r: 2.5 }],
  ['path', { d: 'M7 8.5l7 4.5M7 15.5l7-4.5' }],
  ['path', { d: 'M3 12h1M17 12h1M21 12h1' }],
]

/**
 * Cuts along a dashed line.
 */
export const ScissorsLineDashed = createAnimatedIcon({
  name: 'ScissorsLineDashed',
  iconNode,
  ...ownMotion,
})

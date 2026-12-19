import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/decimals-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h.01' }],
  ['path', { d: 'M9 17h12' }],
  ['path', { d: 'M18 14l3 3-3 3' }],
  ['rect', { x: 6, y: 3, width: 5, height: 8, rx: 2.5 }],
  ['rect', { x: 14, y: 3, width: 5, height: 8, rx: 2.5 }],
]

/**
 * Shows more decimals.
 */
export const DecimalsArrowRight = createAnimatedIcon({
  name: 'DecimalsArrowRight',
  iconNode,
  ...ownMotion,
})

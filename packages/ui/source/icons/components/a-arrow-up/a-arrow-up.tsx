import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/a-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17l4-11 4 11M4.5 13h5' }],
  ['path', { d: 'M18 18V6' }],
  ['path', { d: 'M15 9l3-3 3 3' }],
]

/**
 * Makes text larger.
 */
export const AArrowUp = createAnimatedIcon({ name: 'AArrowUp', iconNode, ...ownMotion })

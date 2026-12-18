import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hop-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c4 2 6 6 5 11-1 4-3 7-5 7s-4-3-5-7C6 9 8 5 12 3z' }],
  ['path', { d: 'M8 9h8M7 14h10' }],
  ['path', { d: 'M12 3V1' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No hops.
 */
export const HopOff = createAnimatedIcon({ name: 'HopOff', iconNode, ...ownMotion })

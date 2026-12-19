import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cap/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17c0-6 3-10 8-10s8 4 8 10' }],
  ['path', { d: 'M3 17h18a2 2 0 0 1-2 3H11' }],
  ['path', { d: 'M11 7v10' }],
]

/**
 * A cap.
 */
export const Cap = createAnimatedIcon({ name: 'Cap', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shower-head/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V7a4 4 0 0 1 8 0' }],
  ['path', { d: 'M9 9a6 6 0 0 1 9 6z' }],
  ['path', { d: 'M13 18l-1 2M16 18l-1 2M19 17l-1 2' }],
]

/**
 * A shower head.
 */
export const ShowerHead = createAnimatedIcon({ name: 'ShowerHead', iconNode, ...ownMotion })

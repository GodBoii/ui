import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-a-z/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8l4-4 4 4M7 4v16' }],
  ['path', { d: 'M14.5 10l2.75-7 2.75 7M15.4 7.8h3.7' }],
  ['path', { d: 'M14.5 14h5l-5 7h5' }],
]

/**
 * Sorts letters from A to Z, up.
 */
export const ArrowUpAZ = createAnimatedIcon({ name: 'ArrowUpAZ', iconNode, ...ownMotion })

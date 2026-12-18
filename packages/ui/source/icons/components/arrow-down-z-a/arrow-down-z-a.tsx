import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-z-a/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16l4 4 4-4M7 20V4' }],
  ['path', { d: 'M14.5 3h5l-5 7h5' }],
  ['path', { d: 'M14.5 21l2.75-7 2.75 7M15.4 18.8h3.7' }],
]

/**
 * Sorts letters from Z to A, down.
 */
export const ArrowDownZA = createAnimatedIcon({ name: 'ArrowDownZA', iconNode, ...ownMotion })

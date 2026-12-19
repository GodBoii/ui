import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/armenian-dram/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 20V10a4 4 0 0 1 8 0' }],
  ['path', { d: 'M6 14h10' }],
  ['path', { d: 'M6 17h10' }],
]

/**
 * The Armenian dram.
 */
export const ArmenianDram = createAnimatedIcon({ name: 'ArmenianDram', iconNode, ...ownMotion })

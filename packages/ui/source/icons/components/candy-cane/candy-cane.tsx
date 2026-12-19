import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/candy-cane/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 21V9a4 4 0 0 1 8 0v1' }],
  ['path', { d: 'M8 13l3-3' }],
  ['path', { d: 'M8 18l3-3' }],
  ['path', { d: 'M13 6l3 2' }],
]

/**
 * A candy cane.
 */
export const CandyCane = createAnimatedIcon({ name: 'CandyCane', iconNode, ...ownMotion })

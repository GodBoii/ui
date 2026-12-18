import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/nepali-rupee/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4h14M5 9h14' }],
  ['path', { d: 'M9 4a5 5 0 0 1 0 10H6l8 7' }],
]

/**
 * The Nepali rupee.
 */
export const NepaliRupee = createAnimatedIcon({ name: 'NepaliRupee', iconNode, ...ownMotion })

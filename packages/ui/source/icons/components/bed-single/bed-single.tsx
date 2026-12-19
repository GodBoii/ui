import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bed-single/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 20v-8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8' }],
  ['path', { d: 'M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M5 17h14' }],
]

/**
 * A single bed.
 */
export const BedSingle = createAnimatedIcon({ name: 'BedSingle', iconNode, ...ownMotion })

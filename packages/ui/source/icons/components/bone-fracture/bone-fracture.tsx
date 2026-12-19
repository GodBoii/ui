import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bone-fracture/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 10l3-3a2.5 2.5 0 0 0-3-4 2.5 2.5 0 0 0-4 3l-2 2' }],
  ['path', { d: 'M11 9l1 2-1 1 1 2' }],
  ['path', { d: 'M7 12a2.5 2.5 0 0 0-3 4 2.5 2.5 0 0 0 4 3l3-3' }],
  ['path', { d: 'M14 13l-1 1' }],
]

/**
 * A broken bone.
 */
export const BoneFracture = createAnimatedIcon({ name: 'BoneFracture', iconNode, ...ownMotion })

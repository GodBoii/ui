import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/guitar-electric/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 10l6-6' }],
  ['path', { d: 'M18 2l4 4' }],
  ['path', { d: 'M11 9l-3-2-2 3 1 3-4 3 2 4 4 2 3-4 3 1 3-2-2-3z' }],
  ['path', { d: 'M10 14l2 2' }],
]

/**
 * An electric guitar.
 */
export const GuitarElectric = createAnimatedIcon({ name: 'GuitarElectric', iconNode, ...ownMotion })

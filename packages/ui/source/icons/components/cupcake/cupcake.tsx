import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cupcake/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 11a7 5 0 0 1 14 0' }],
  ['path', { d: 'M4 11h16l-2 10H6z' }],
  ['path', { d: 'M10 11l1 10M14 11l-1 10' }],
  ['path', { d: 'M12 6V3' }],
]

/**
 * A cupcake.
 */
export const Cupcake = createAnimatedIcon({ name: 'Cupcake', iconNode, ...ownMotion })

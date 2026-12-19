import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vegan/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4c3 5 5 11 6 16 2-6 5-11 11-16-4 0-8 2-9 6' }],
  ['path', { d: 'M20 3c0 3-2 5-5 5' }],
]

/**
 * Vegan.
 */
export const Vegan = createAnimatedIcon({ name: 'Vegan', iconNode, ...ownMotion })

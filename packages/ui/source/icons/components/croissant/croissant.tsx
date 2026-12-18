import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/croissant/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 15c0-5 4-9 8-9s8 4 8 9c-2 2-5 1-6-1l-2-3-2 3c-1 2-4 3-6 1z' }],
  ['path', { d: 'M9 8l2 5M15 8l-2 5' }],
]

/**
 * A croissant.
 */
export const Croissant = createAnimatedIcon({ name: 'Croissant', iconNode, ...ownMotion })

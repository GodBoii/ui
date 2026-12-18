import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/banana/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 14c5 1 11-2 13-9l2-1c1 8-5 15-13 15a4 4 0 0 1-2-5z' }],
  ['path', { d: 'M17 5l-1-2' }],
]

/**
 * A banana.
 */
export const Banana = createAnimatedIcon({ name: 'Banana', iconNode, ...ownMotion })

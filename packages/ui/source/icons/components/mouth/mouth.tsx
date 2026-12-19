import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouth/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 12c3-3 6-4 10-2 4-2 7-1 10 2-3 4-6 6-10 6s-7-2-10-6z' }],
  ['path', { d: 'M2 12h20' }],
]

/**
 * A mouth.
 */
export const Mouth = createAnimatedIcon({ name: 'Mouth', iconNode, ...ownMotion })

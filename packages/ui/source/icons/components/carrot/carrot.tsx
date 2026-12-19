import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carrot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 9c-3-1-5 0-6 2L3 21l9-6c2-1 3-3 2-6z' }],
  ['path', { d: 'M15 9l3-6M15 9l6-3M15 9l5 1' }],
]

/**
 * A carrot.
 */
export const Carrot = createAnimatedIcon({ name: 'Carrot', iconNode, ...ownMotion })

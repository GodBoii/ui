import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/parasol/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11a9 9 0 0 1 18 0z' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M12 2v1' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * A parasol.
 */
export const Parasol = createAnimatedIcon({ name: 'Parasol', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/castle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21V6h3v2h3V6h3v2' }],
  ['path', { d: 'M12 8V6h3v2h3V6h3v15' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M10 21v-5a2 2 0 0 1 4 0v5' }],
]

/**
 * A castle.
 */
export const Castle = createAnimatedIcon({ name: 'Castle', iconNode, ...ownMotion })

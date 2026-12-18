import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/crown/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7l4 4 5-7 5 7 4-4-2 12H5z' }],
  ['path', { d: 'M5 21h14' }],
]

/**
 * A crown.
 */
export const Crown = createAnimatedIcon({ name: 'Crown', iconNode, ...ownMotion })

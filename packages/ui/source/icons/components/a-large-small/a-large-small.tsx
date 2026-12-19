import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/a-large-small/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 18l5-13 5 13M4 14h6' }],
  ['path', { d: 'M14 18l3.5-8 3.5 8M15 15.5h5' }],
]

/**
 * Text in two sizes.
 */
export const ALargeSmall = createAnimatedIcon({ name: 'ALargeSmall', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-5/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M21 10h-4v3h1a2.5 2.5 0 0 1 0 5h-2' }],
]

/**
 * A heading of level five.
 */
export const Heading5 = createAnimatedIcon({ name: 'Heading5', iconNode, ...ownMotion })

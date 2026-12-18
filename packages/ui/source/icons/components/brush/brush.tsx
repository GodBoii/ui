import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brush/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9.5 14.5l9-9a2 2 0 0 1 3 3l-9 9' }],
  ['path', { d: 'M9 14c-3 0-4 2-4 4s-1 3-3 3c2 1 5 1 7-1s2-4 0-6z' }],
]

/**
 * A brush.
 */
export const Brush = createAnimatedIcon({ name: 'Brush', iconNode, ...ownMotion })

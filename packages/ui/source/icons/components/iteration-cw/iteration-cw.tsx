import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/iteration-cw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 10a8 8 0 1 1 8 8H4' }],
  ['path', { d: 'M8 14l-4 4 4 4' }],
]

/**
 * Repeats forward.
 */
export const IterationCw = createAnimatedIcon({ name: 'IterationCw', iconNode, ...ownMotion })

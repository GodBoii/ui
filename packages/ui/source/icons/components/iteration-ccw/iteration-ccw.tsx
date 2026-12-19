import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/iteration-ccw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 10a8 8 0 1 0-8 8h8' }],
  ['path', { d: 'M16 14l4 4-4 4' }],
]

/**
 * Repeats backward.
 */
export const IterationCcw = createAnimatedIcon({ name: 'IterationCcw', iconNode, ...ownMotion })

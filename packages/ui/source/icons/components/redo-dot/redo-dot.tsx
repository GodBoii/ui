import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/redo-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm15 14 5-5-5-5' }],
  ['path', { d: 'M20 9H9.500a5.500 5.500 0 0 0 0 11H13' }],
  ['path', { d: 'M7 21h.01' }],
]

/**
 * Redoes from a point.
 */
export const RedoDot = createAnimatedIcon({ name: 'RedoDot', iconNode, ...ownMotion })

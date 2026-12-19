import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/undo-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 14 4 9l5-5' }],
  ['path', { d: 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11' }],
  ['path', { d: 'M17 21h.01' }],
]

/**
 * Undoes to a point.
 */
export const UndoDot = createAnimatedIcon({ name: 'UndoDot', iconNode, ...ownMotion })

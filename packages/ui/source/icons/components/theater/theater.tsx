import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/theater/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3h18' }],
  ['path', { d: 'M3 3v18M21 3v18' }],
  ['path', { d: 'M3 7c3 3 6 3 9 0 3 3 6 3 9 0' }],
  ['path', { d: 'M7 21h10' }],
]

/**
 * A theater stage.
 */
export const Theater = createAnimatedIcon({ name: 'Theater', iconNode, ...ownMotion })

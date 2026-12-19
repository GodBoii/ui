import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/concierge-bell/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 18h18' }],
  ['path', { d: 'M4 18a8 8 0 0 1 16 0' }],
  ['path', { d: 'M12 10V7' }],
  ['path', { d: 'M10 7h4' }],
]

/**
 * A desk bell.
 */
export const ConciergeBell = createAnimatedIcon({ name: 'ConciergeBell', iconNode, ...ownMotion })

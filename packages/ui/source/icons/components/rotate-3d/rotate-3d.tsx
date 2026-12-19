import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16.5 7.6C20 8.4 22 10.1 22 12c0 2.8-4.5 5-10 5S2 14.8 2 12s4.5-5 10-5' }],
  ['path', { d: 'M9 4l3 3-3 3' }],
  ['path', { d: 'M12 3v18' }],
]

/**
 * Rotates in three dimensions.
 */
export const Rotate3d = createAnimatedIcon({ name: 'Rotate3d', iconNode, ...ownMotion })

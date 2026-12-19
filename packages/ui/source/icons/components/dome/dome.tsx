import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dome/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 17a8 8 0 0 1 16 0' }],
  ['path', { d: 'M2 17h20' }],
  ['path', { d: 'M4 17v4h16v-4' }],
  ['path', { d: 'M12 9V5' }],
]

/**
 * A dome.
 */
export const Dome = createAnimatedIcon({ name: 'Dome', iconNode, ...ownMotion })

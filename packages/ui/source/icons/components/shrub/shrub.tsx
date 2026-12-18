import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shrub/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21v-6' }],
  ['path', { d: 'M6 15a4 4 0 0 1-1-7 5 5 0 0 1 9-3 4 4 0 0 1 6 4 4 4 0 0 1-2 6z' }],
  ['path', { d: 'M9 21h6' }],
]

/**
 * A shrub.
 */
export const Shrub = createAnimatedIcon({ name: 'Shrub', iconNode, ...ownMotion })

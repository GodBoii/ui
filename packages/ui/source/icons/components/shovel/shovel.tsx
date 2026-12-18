import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shovel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 3l-9 9' }],
  ['path', { d: 'M18 2l4 4' }],
  ['path', { d: 'M12 12l-2-2-6 6c-1 1-1 3 0 4s3 1 4 0l6-6z' }],
]

/**
 * A shovel.
 */
export const Shovel = createAnimatedIcon({ name: 'Shovel', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/worm/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17c0-4 3-6 5-6s3 3 5 3 3-3 5-3 3 2 3 4' }],
  ['path', { d: 'M21 14h.01' }],
]

/**
 * A worm.
 */
export const Worm = createAnimatedIcon({ name: 'Worm', iconNode, ...ownMotion })

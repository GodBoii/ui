import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/waves-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 18c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0' }],
  ['path', { d: 'M12 2v10' }],
  ['path', { d: 'M9 9l3 3 3-3' }],
]

/**
 * Water goes down.
 */
export const WavesArrowDown = createAnimatedIcon({ name: 'WavesArrowDown', iconNode, ...ownMotion })

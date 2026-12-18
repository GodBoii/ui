import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cctv/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5l14 6-2 4L1 9z' }],
  ['path', { d: 'M14 14l2 3h4' }],
  ['path', { d: 'M20 14v6' }],
]

/**
 * A security camera.
 */
export const Cctv = createAnimatedIcon({ name: 'Cctv', iconNode, ...ownMotion })

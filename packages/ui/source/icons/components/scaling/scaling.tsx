import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scaling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }],
  ['path', { d: 'M14 15H9v-5' }],
  ['path', { d: 'M21 3l-12 12' }],
  ['path', { d: 'M16 3h5v5' }],
]

/**
 * Scales an object.
 */
export const Scaling = createAnimatedIcon({ name: 'Scaling', iconNode, ...ownMotion })

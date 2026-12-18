import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/handbag/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h16l-1 12H5z' }],
  ['path', { d: 'M8 9a4 4 0 0 1 8 0' }],
]

/**
 * A handbag.
 */
export const Handbag = createAnimatedIcon({ name: 'Handbag', iconNode, ...ownMotion })

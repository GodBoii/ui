import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pointer-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm5 3 14 8-6.5 1.8L10 19z' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No pointer.
 */
export const PointerOff = createAnimatedIcon({ name: 'PointerOff', iconNode, ...ownMotion })

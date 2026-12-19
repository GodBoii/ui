import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trowel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 10l-9 3 6 6 3-9' }],
  ['path', { d: 'M14 10l6-6' }],
  ['path', { d: 'M18 2l4 4' }],
]

/**
 * A trowel.
 */
export const Trowel = createAnimatedIcon({ name: 'Trowel', iconNode, ...ownMotion })

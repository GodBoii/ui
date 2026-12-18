import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3v10' }],
  ['path', { d: 'M9 13h8l2 8H7z' }],
  ['path', { d: 'M11 17v4M15 17v4' }],
]

/**
 * A mop.
 */
export const Mop = createAnimatedIcon({ name: 'Mop', iconNode, ...ownMotion })

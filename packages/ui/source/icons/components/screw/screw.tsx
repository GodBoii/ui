import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/screw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8v3H8z' }],
  ['path', { d: 'M10 6v13l2 2 2-2V6' }],
  ['path', { d: 'M10 10l4-1M10 14l4-1' }],
]

/**
 * A screw.
 */
export const Screw = createAnimatedIcon({ name: 'Screw', iconNode, ...ownMotion })

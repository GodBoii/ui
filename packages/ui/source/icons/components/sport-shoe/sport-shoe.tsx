import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sport-shoe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17V9l4-2 3 3 5 1 5 3a2 2 0 0 1 2 2v1z' }],
  ['path', { d: 'M3 20h18' }],
  ['path', { d: 'M10 10l-1 2M13 11l-1 2' }],
]

/**
 * A sports shoe.
 */
export const SportShoe = createAnimatedIcon({ name: 'SportShoe', iconNode, ...ownMotion })

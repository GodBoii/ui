import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h7' }],
  ['path', { d: 'M21 12v4a2 2 0 0 1-2 2h-4' }],
  ['path', { d: 'M17 15l-3 3 3 3' }],
]

/**
 * Moves to the end of a list.
 */
export const ListEnd = createAnimatedIcon({ name: 'ListEnd', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-x-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M16 15l5 5' }],
  ['path', { d: 'M21 15l-5 5' }],
]

/**
 * Removes a list.
 */
export const ListXCorner = createAnimatedIcon({ name: 'ListXCorner', iconNode, ...ownMotion })

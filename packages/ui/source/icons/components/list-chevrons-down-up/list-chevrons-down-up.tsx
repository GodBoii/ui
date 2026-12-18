import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-chevrons-down-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h9' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M15 4l3 3 3-3' }],
  ['path', { d: 'M15 20l3-3 3 3' }],
]

/**
 * Collapses a list.
 */
export const ListChevronsDownUp = createAnimatedIcon({
  name: 'ListChevronsDownUp',
  iconNode,
  ...ownMotion,
})

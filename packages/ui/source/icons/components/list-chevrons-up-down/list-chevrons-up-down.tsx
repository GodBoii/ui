import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-chevrons-up-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h9' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M15 7l3-3 3 3' }],
  ['path', { d: 'M15 17l3 3 3-3' }],
]

/**
 * Expands a list.
 */
export const ListChevronsUpDown = createAnimatedIcon({
  name: 'ListChevronsUpDown',
  iconNode,
  ...ownMotion,
})

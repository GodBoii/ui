import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tickets-plane/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4h14v4a2 2 0 0 0 0 4v4H7' }],
  ['path', { d: 'M3 8v12h14' }],
  ['path', { d: 'M11 10l3 1 3-2h1l-1 3-3 1' }],
]

/**
 * Plane tickets.
 */
export const TicketsPlane = createAnimatedIcon({ name: 'TicketsPlane', iconNode, ...ownMotion })

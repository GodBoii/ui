import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tickets/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4h14v4a2 2 0 0 0 0 4v4H7' }],
  ['path', { d: 'M3 8v12h14' }],
  ['path', { d: 'M13 6v1M13 10v1M13 14v1' }],
]

/**
 * Tickets.
 */
export const Tickets = createAnimatedIcon({ name: 'Tickets', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendars/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 6, width: 14, height: 14, rx: 2 }],
  ['path', { d: 'M7 10h14' }],
  ['path', { d: 'M11 4v3M17 4v3' }],
  ['path', { d: 'M3 9v10a3 3 0 0 0 3 3h11' }],
]

/**
 * Several calendars.
 */
export const Calendars = createAnimatedIcon({ name: 'Calendars', iconNode, ...ownMotion })

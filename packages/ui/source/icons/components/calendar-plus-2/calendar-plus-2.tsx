import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-plus-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M17.5 14.7L17.5 20.3' }],
  ['path', { d: 'M14.7 17.5L20.3 17.5' }],
]

/**
 * Adds an event.
 */
export const CalendarPlus2 = createAnimatedIcon({ name: 'CalendarPlus2', iconNode, ...ownMotion })

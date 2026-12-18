import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-x-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M15.4 15.4L19.6 19.6' }],
  ['path', { d: 'M19.6 15.4L15.4 19.6' }],
]

/**
 * Cancels an event.
 */
export const CalendarX2 = createAnimatedIcon({ name: 'CalendarX2', iconNode, ...ownMotion })

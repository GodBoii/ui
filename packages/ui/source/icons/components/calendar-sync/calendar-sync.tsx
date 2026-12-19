import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-sync/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M20.54 17.12A3.04 3.04 0 0 0 15.22 15.41L14.46 16.36' }],
  ['path', { d: 'M14.46 14.46L14.46 16.36L16.36 16.36' }],
  ['path', { d: 'M14.46 17.88A3.04 3.04 0 0 0 19.78 19.59L20.54 18.64' }],
  ['path', { d: 'M20.54 20.54L20.54 18.64L18.64 18.64' }],
]

/**
 * Syncs a calendar.
 */
export const CalendarSync = createAnimatedIcon({ name: 'CalendarSync', iconNode, ...ownMotion })

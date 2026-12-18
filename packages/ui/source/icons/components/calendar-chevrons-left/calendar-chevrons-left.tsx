import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-chevrons-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M11.65 18.3L8.85 15.5L11.65 12.7' }],
  ['path', { d: 'M14.8 18.3L12 15.5L14.8 12.7' }],
]

/**
 * Jumps earlier in the calendar.
 */
export const CalendarChevronsLeft = createAnimatedIcon({
  name: 'CalendarChevronsLeft',
  iconNode,
  ...ownMotion,
})

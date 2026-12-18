import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-chevrons-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M12.35 12.7L15.15 15.5L12.35 18.3' }],
  ['path', { d: 'M9.2 12.7L12 15.5L9.2 18.3' }],
]

/**
 * Jumps later in the calendar.
 */
export const CalendarChevronsRight = createAnimatedIcon({
  name: 'CalendarChevronsRight',
  iconNode,
  ...ownMotion,
})

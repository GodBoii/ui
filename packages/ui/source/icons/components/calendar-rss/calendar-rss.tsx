import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-rss/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M13.3 16.6A3.6 3.6 0 0 1 16.9 20.2' }],
  ['path', { d: 'M13.3 13.8A6.4 6.4 0 0 1 19.7 20.2' }],
  ['path', { d: 'M13.7 19.8L13.7 19.8' }],
]

/**
 * A calendar feed.
 */
export const CalendarRss = createAnimatedIcon({ name: 'CalendarRss', iconNode, ...ownMotion })

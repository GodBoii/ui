import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  [
    'path',
    { d: 'M17.5 15.7L17.5 14.08M17.5 19.3L17.5 20.92M15.7 17.5L14.08 17.5M19.3 17.5L20.92 17.5' },
  ],
  ['circle', { cx: 17.5, cy: 17.5, r: 1.8 }],
]

/**
 * Calendar settings.
 */
export const CalendarCog = createAnimatedIcon({ name: 'CalendarCog', iconNode, ...ownMotion })

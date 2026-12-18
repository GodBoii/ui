import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/database-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M4 5.25C4 3.97 6.7 3 10 3C13.3 3 16 3.97 16 5.25C16 6.53 13.3 7.5 10 7.5C6.7 7.5 4 6.53 4 5.25',
    },
  ],
  ['path', { d: 'M4 5.25L4 14.25C4 15.52 6.7 16.5 10 16.5C13.3 16.5 16 15.52 16 14.25L16 5.25' }],
  ['path', { d: 'M4 9.75C4 11.02 6.7 12 10 12C13.3 12 16 11.02 16 9.75' }],
  ['path', { d: 'M18 16.4L18 14.96M18 19.6L18 21.04M16.4 18L14.96 18M19.6 18L21.04 18' }],
  ['circle', { cx: 18, cy: 18, r: 1.6 }],
]

/**
 * Database settings.
 */
export const DatabaseCog = createAnimatedIcon({ name: 'DatabaseCog', iconNode, ...ownMotion })

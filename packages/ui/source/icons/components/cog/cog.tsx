import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['circle', { cx: 12, cy: 12, r: 1.5 }],
  [
    'path',
    {
      d: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2',
    },
  ],
]

/**
 * A cog.
 */
export const Cog = createAnimatedIcon({ name: 'Cog', iconNode, ...ownMotion })

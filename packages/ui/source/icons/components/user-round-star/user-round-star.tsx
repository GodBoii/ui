import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-star/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  [
    'path',
    {
      d: 'M18 13.4L19.12 15.68L21.6 16.04L19.8 17.8L20.24 20.28L18 19.12L15.76 20.28L16.2 17.8L14.4 16.04L16.88 15.68z',
    },
  ],
]

/**
 * A favorite person.
 */
export const UserRoundStar = createAnimatedIcon({ name: 'UserRoundStar', iconNode, ...ownMotion })

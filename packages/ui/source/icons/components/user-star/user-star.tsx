import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-star/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  [
    'path',
    {
      d: 'M19 6.4L20.12 8.68L22.6 9.04L20.8 10.8L21.24 13.28L19 12.12L16.76 13.28L17.2 10.8L15.4 9.04L17.88 8.68z',
    },
  ],
]

/**
 * A favorite person.
 */
export const UserStar = createAnimatedIcon({ name: 'UserStar', iconNode, ...ownMotion })

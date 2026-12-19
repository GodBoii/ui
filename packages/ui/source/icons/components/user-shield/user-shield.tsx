import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-shield/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  [
    'path',
    {
      d: 'M19 7.58L22.04 8.72L22.04 11C22.04 12.71 20.75 13.96 19 14.42C17.25 13.96 15.96 12.71 15.96 11L15.96 8.72z',
    },
  ],
]

/**
 * A protected account.
 */
export const UserShield = createAnimatedIcon({ name: 'UserShield', iconNode, ...ownMotion })

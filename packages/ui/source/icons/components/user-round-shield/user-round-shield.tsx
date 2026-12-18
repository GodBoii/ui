import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-shield/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  [
    'path',
    {
      d: 'M18 13.58L21.04 14.72L21.04 17C21.04 18.71 19.75 19.96 18 20.42C16.25 19.96 14.96 18.71 14.96 17L14.96 14.72z',
    },
  ],
]

/**
 * A protected account.
 */
export const UserRoundShield = createAnimatedIcon({
  name: 'UserRoundShield',
  iconNode,
  ...ownMotion,
})

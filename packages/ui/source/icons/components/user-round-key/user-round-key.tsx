import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['circle', { cx: 16.8, cy: 18.2, r: 1.5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M17.88 17.12L20.4 14.6' }],
  ['path', { d: 'M19.5 15.5L20.4 16.4' }],
]

/**
 * Access for a person.
 */
export const UserRoundKey = createAnimatedIcon({ name: 'UserRoundKey', iconNode, ...ownMotion })

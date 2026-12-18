import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-group/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 8, r: 3.5 }],
  ['circle', { cx: 5, cy: 9, r: 2 }],
  ['circle', { cx: 19, cy: 9, r: 2 }],
  ['path', { d: 'M5.5 21a6.5 6.5 0 0 1 13 0' }],
  ['path', { d: 'M2 18a4 4 0 0 1 4-4' }],
  ['path', { d: 'M22 18a4 4 0 0 0-4-4' }],
]

/**
 * A group of people.
 */
export const UserRoundGroup = createAnimatedIcon({ name: 'UserRoundGroup', iconNode, ...ownMotion })

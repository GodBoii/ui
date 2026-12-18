import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-exclamation-point/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M18 13.5v3.5' }],
  ['path', { d: 'M18 20h.01' }],
]

/**
 * An account that needs attention.
 */
export const UserRoundExclamationPoint = createAnimatedIcon({
  name: 'UserRoundExclamationPoint',
  iconNode,
  ...ownMotion,
})

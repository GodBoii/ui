import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-exclamation-point/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M19 7.5v3.5' }],
  ['path', { d: 'M19 14h.01' }],
]

/**
 * An account that needs attention.
 */
export const UserExclamationPoint = createAnimatedIcon({
  name: 'UserExclamationPoint',
  iconNode,
  ...ownMotion,
})

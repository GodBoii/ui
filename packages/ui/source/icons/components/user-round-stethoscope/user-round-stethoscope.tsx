import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-stethoscope/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['circle', { cx: 21.5, cy: 15.5, r: 1 }],
  ['path', { d: 'M2 21a8 8 0 0 1 10-6.5' }],
  ['path', { d: 'M14 13v2.5a2.5 2.5 0 0 0 5 0V13' }],
  ['path', { d: 'M16.5 18v.5a2.5 2.5 0 0 0 5 0V17' }],
]

/**
 * A doctor.
 */
export const UserRoundStethoscope = createAnimatedIcon({
  name: 'UserRoundStethoscope',
  iconNode,
  ...ownMotion,
})

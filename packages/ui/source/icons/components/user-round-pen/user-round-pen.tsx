import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 10-6.5' }],
  ['path', { d: 'M14 21L14.5 18.5L19.5 13.5A1.4 1.4 0 0 1 21.5 15.5L16.5 20.5z' }],
]

/**
 * Edits a profile.
 */
export const UserRoundPen = createAnimatedIcon({ name: 'UserRoundPen', iconNode, ...ownMotion })

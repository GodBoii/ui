import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-group/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 8, r: 3 }],
  ['circle', { cx: 5, cy: 9, r: 2 }],
  ['circle', { cx: 19, cy: 9, r: 2 }],
  ['path', { d: 'M6 20a6 6 0 0 1 12 0' }],
  ['path', { d: 'M2 18a4 4 0 0 1 4-4' }],
  ['path', { d: 'M22 18a4 4 0 0 0-4-4' }],
]

/**
 * A group of people.
 */
export const UserGroup = createAnimatedIcon({ name: 'UserGroup', iconNode, ...ownMotion })

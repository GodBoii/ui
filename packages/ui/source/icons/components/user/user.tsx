import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 8, r: 4 }],
  ['path', { d: 'M5 20a7 7 0 0 1 14 0' }],
]

/**
 * Represents a person or an account.
 */
export const User = createAnimatedIcon({ name: 'User', iconNode, ...ownMotion })

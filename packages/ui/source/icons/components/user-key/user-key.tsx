import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['circle', { cx: 17.8, cy: 12.2, r: 1.5 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M18.88 11.12L21.4 8.6' }],
  ['path', { d: 'M20.5 9.5L21.4 10.4' }],
]

/**
 * Access for a person.
 */
export const UserKey = createAnimatedIcon({ name: 'UserKey', iconNode, ...ownMotion })

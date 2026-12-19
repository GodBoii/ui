import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/users-collaboration/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 7, r: 3 }],
  ['circle', { cx: 17, cy: 7, r: 3 }],
  ['path', { d: 'M2 19a5 5 0 0 1 10 0' }],
  ['path', { d: 'M12 19a5 5 0 0 1 10 0' }],
  ['path', { d: 'M10 9h4' }],
]

/**
 * People working together.
 */
export const UsersCollaboration = createAnimatedIcon({
  name: 'UsersCollaboration',
  iconNode,
  ...ownMotion,
})

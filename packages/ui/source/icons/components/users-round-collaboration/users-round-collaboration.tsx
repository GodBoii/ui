import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/users-round-collaboration/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 7, r: 3.5 }],
  ['circle', { cx: 17, cy: 7, r: 3.5 }],
  ['path', { d: 'M1 21a6 6 0 0 1 11 0' }],
  ['path', { d: 'M12 21a6 6 0 0 1 11 0' }],
  ['path', { d: 'M10.5 7h3' }],
]

/**
 * People working together.
 */
export const UsersRoundCollaboration = createAnimatedIcon({
  name: 'UsersRoundCollaboration',
  iconNode,
  ...ownMotion,
})

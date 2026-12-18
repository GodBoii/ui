import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-pull-request-create/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['circle', { cx: 18, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M18 12v4.5' }],
  ['path', { d: 'M18 3.6L18 8.4' }],
  ['path', { d: 'M15.6 6L20.4 6' }],
]

/**
 * Opens a change request.
 */
export const GitPullRequestCreate = createAnimatedIcon({
  name: 'GitPullRequestCreate',
  iconNode,
  ...ownMotion,
})

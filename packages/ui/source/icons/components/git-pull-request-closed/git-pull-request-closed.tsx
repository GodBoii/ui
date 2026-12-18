import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-pull-request-closed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['circle', { cx: 18, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M18 12v4.5' }],
  ['path', { d: 'M16.2 4.2L19.8 7.8' }],
  ['path', { d: 'M19.8 4.2L16.2 7.8' }],
]

/**
 * A closed change request.
 */
export const GitPullRequestClosed = createAnimatedIcon({
  name: 'GitPullRequestClosed',
  iconNode,
  ...ownMotion,
})

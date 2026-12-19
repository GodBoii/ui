import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-pull-request-draft/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['circle', { cx: 18, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M18 5v1' }],
  ['path', { d: 'M18 10v3' }],
]

/**
 * A draft change request.
 */
export const GitPullRequestDraft = createAnimatedIcon({
  name: 'GitPullRequestDraft',
  iconNode,
  ...ownMotion,
})

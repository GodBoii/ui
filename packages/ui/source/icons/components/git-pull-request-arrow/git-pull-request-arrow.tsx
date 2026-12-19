import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-pull-request-arrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 18, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5V20' }],
  ['path', { d: 'M3 17l3 3 3-3' }],
  ['path', { d: 'M18 16.5V9a3 3 0 0 0-3-3h-4' }],
  ['path', { d: 'M14 3l-3 3 3 3' }],
]

/**
 * A change that is merged down.
 */
export const GitPullRequestArrow = createAnimatedIcon({
  name: 'GitPullRequestArrow',
  iconNode,
  ...ownMotion,
})

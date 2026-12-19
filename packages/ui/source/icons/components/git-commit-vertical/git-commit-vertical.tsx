import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-commit-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M12 2L12 8' }],
  ['path', { d: 'M12 16L12 22' }],
]

/**
 * A commit in a vertical history.
 */
export const GitCommitVertical = createAnimatedIcon({
  name: 'GitCommitVertical',
  iconNode,
  ...ownMotion,
})

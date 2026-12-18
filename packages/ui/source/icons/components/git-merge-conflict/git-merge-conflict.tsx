import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-merge-conflict/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M6 8c0 4 3 6 8 6' }],
  ['path', { d: 'M15.9 12.9L20.1 17.1' }],
  ['path', { d: 'M20.1 12.9L15.9 17.1' }],
]

/**
 * Branches that cannot merge.
 */
export const GitMergeConflict = createAnimatedIcon({
  name: 'GitMergeConflict',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-branch-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 18, r: 3 }],
  ['path', { d: 'M6 3v12' }],
  ['path', { d: 'M18 10a8 8 0 0 1-8 8' }],
  ['path', { d: 'M18 2L18 8' }],
  ['path', { d: 'M15 5L21 5' }],
]

/**
 * Creates a branch.
 */
export const GitBranchPlus = createAnimatedIcon({ name: 'GitBranchPlus', iconNode, ...ownMotion })

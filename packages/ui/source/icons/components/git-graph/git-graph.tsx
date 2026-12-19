import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-graph/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2 }],
  ['circle', { cx: 6, cy: 19, r: 2 }],
  ['circle', { cx: 18, cy: 9, r: 2 }],
  ['path', { d: 'M6 7v10' }],
  ['path', { d: 'M18 11v1a4 4 0 0 1-4 4H8' }],
]

/**
 * A history of branches.
 */
export const GitGraph = createAnimatedIcon({ name: 'GitGraph', iconNode, ...ownMotion })

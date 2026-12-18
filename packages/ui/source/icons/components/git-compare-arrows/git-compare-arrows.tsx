import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-compare-arrows/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 20V9a2 2 0 0 0-2-2h-6' }],
  ['path', { d: 'M13 4l-3 3 3 3' }],
  ['path', { d: 'M6 4v11a2 2 0 0 0 2 2h6' }],
  ['path', { d: 'M11 14l3 3-3 3' }],
]

/**
 * Compares two versions.
 */
export const GitCompareArrows = createAnimatedIcon({
  name: 'GitCompareArrows',
  iconNode,
  ...ownMotion,
})

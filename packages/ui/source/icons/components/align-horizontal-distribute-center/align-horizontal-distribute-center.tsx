import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-distribute-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 2v4M7 18v4' }],
  ['path', { d: 'M17 2v6M17 16v6' }],
  ['rect', { x: 5, y: 6, width: 4, height: 12, rx: 1.5 }],
  ['rect', { x: 15, y: 8, width: 4, height: 8, rx: 1.5 }],
]

/**
 * Spaces items evenly by their centers, side by side.
 */
export const AlignHorizontalDistributeCenter = createAnimatedIcon({
  name: 'AlignHorizontalDistributeCenter',
  iconNode,
  ...ownMotion,
})

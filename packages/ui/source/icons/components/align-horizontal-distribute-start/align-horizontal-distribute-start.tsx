import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-distribute-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3v18' }],
  ['path', { d: 'M14 3v18' }],
  ['rect', { x: 6, y: 6, width: 4, height: 12, rx: 1.5 }],
  ['rect', { x: 16, y: 8, width: 4, height: 8, rx: 1.5 }],
]

/**
 * Spaces items evenly by their starts, side by side.
 */
export const AlignHorizontalDistributeStart = createAnimatedIcon({
  name: 'AlignHorizontalDistributeStart',
  iconNode,
  ...ownMotion,
})

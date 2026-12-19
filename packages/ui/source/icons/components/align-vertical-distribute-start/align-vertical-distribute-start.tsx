import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-distribute-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 4L3 4' }],
  ['path', { d: 'M21 14L3 14' }],
  ['rect', { x: 6, y: 6, width: 12, height: 4, rx: 1.5 }],
  ['rect', { x: 8, y: 16, width: 8, height: 4, rx: 1.5 }],
]

/**
 * Spaces items evenly by their starts, one above the other.
 */
export const AlignVerticalDistributeStart = createAnimatedIcon({
  name: 'AlignVerticalDistributeStart',
  iconNode,
  ...ownMotion,
})

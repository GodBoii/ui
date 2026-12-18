import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-distribute-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M22 7L18 7M6 7L2 7' }],
  ['path', { d: 'M22 17L16 17M8 17L2 17' }],
  ['rect', { x: 6, y: 5, width: 12, height: 4, rx: 1.5 }],
  ['rect', { x: 8, y: 15, width: 8, height: 4, rx: 1.5 }],
]

/**
 * Spaces items evenly by their centers, one above the other.
 */
export const AlignVerticalDistributeCenter = createAnimatedIcon({
  name: 'AlignVerticalDistributeCenter',
  iconNode,
  ...ownMotion,
})

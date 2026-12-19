import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-distribute-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 10L3 10' }],
  ['path', { d: 'M21 20L3 20' }],
  ['rect', { x: 6, y: 4, width: 12, height: 4, rx: 1.5 }],
  ['rect', { x: 8, y: 14, width: 8, height: 4, rx: 1.5 }],
]

/**
 * Spaces items evenly by their ends, one above the other.
 */
export const AlignVerticalDistributeEnd = createAnimatedIcon({
  name: 'AlignVerticalDistributeEnd',
  iconNode,
  ...ownMotion,
})

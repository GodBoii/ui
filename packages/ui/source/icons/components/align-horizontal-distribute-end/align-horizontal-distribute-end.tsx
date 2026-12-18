import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-distribute-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3v18' }],
  ['path', { d: 'M20 3v18' }],
  ['rect', { x: 4, y: 6, width: 4, height: 12, rx: 1.5 }],
  ['rect', { x: 14, y: 8, width: 4, height: 8, rx: 1.5 }],
]

/**
 * Spaces items evenly by their ends, side by side.
 */
export const AlignHorizontalDistributeEnd = createAnimatedIcon({
  name: 'AlignHorizontalDistributeEnd',
  iconNode,
  ...ownMotion,
})

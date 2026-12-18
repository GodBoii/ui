import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stretch-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 6, rx: 2 }],
  ['rect', { x: 2, y: 14, width: 20, height: 6, rx: 2 }],
]

/**
 * Stretches horizontally.
 */
export const StretchHorizontal = createAnimatedIcon({
  name: 'StretchHorizontal',
  iconNode,
  ...ownMotion,
})

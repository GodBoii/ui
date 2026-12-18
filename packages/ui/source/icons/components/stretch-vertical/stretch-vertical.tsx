import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stretch-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 2, width: 6, height: 20, rx: 2 }],
  ['rect', { x: 14, y: 2, width: 6, height: 20, rx: 2 }],
]

/**
 * Stretches vertically.
 */
export const StretchVertical = createAnimatedIcon({
  name: 'StretchVertical',
  iconNode,
  ...ownMotion,
})

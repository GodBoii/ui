import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-dimensions/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 11V7h4' }],
  ['path', { d: 'M17 13v4h-4' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * The size of a box.
 */
export const SquareDimensions = createAnimatedIcon({
  name: 'SquareDimensions',
  iconNode,
  ...ownMotion,
})

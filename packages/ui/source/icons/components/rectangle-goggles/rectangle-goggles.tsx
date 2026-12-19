import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-goggles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 3 }],
  ['path', { d: 'M2 14h7l3-2 3 2h7' }],
]

/**
 * Goggles.
 */
export const RectangleGoggles = createAnimatedIcon({
  name: 'RectangleGoggles',
  iconNode,
  ...ownMotion,
})

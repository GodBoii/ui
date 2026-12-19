import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-vertical-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 2, width: 12, height: 13, rx: 2 }],
  ['path', { d: 'M12 15v7' }],
  ['path', { d: 'M9 19l3 3 3-3' }],
]

/**
 * Sends a frame down.
 */
export const RectangleVerticalArrowDown = createAnimatedIcon({
  name: 'RectangleVerticalArrowDown',
  iconNode,
  ...ownMotion,
})

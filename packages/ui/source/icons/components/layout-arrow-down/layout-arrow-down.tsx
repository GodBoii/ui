import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 7, rx: 1 }],
  ['path', { d: 'M12 13v8' }],
  ['path', { d: 'M8 17l4 4 4-4' }],
]

/**
 * Adds a block below.
 */
export const LayoutArrowDown = createAnimatedIcon({
  name: 'LayoutArrowDown',
  iconNode,
  ...ownMotion,
})

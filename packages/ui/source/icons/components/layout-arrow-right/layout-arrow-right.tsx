import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 18, rx: 1 }],
  ['path', { d: 'M13 12L21 12' }],
  ['path', { d: 'M17 16L21 12L17 8' }],
]

/**
 * Adds a block to the right.
 */
export const LayoutArrowRight = createAnimatedIcon({
  name: 'LayoutArrowRight',
  iconNode,
  ...ownMotion,
})

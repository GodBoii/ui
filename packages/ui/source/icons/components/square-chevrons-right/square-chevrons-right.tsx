import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevrons-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12.5 8L16.5 12L12.5 16' }],
  ['path', { d: 'M8 8L12 12L8 16' }],
]

/**
 * Goes far right, in a square.
 */
export const SquareChevronsRight = createAnimatedIcon({
  name: 'SquareChevronsRight',
  iconNode,
  ...ownMotion,
})
